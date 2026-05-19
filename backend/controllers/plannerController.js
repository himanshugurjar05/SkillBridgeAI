const Timetable = require('../models/Timetable');
const User = require('../models/User');

// @desc    Generate a smart timetable
// @route   POST /api/v1/planner/generate
// @access  Public
exports.generateTimetable = async (req, res, next) => {
  try {
    const { name, dailyStudyHours, subjects, difficultyLevel, goal, wakeUpTime, sleepTime } = req.body;

    // 1. Create or Update User (for this demo, we'll just use the name as ID if no email)
    let user = await User.findOne({ name });
    if (!user) {
      user = await User.create({
        name,
        preferences: { dailyStudyHours, subjects, difficultyLevel, goal, wakeUpTime, sleepTime }
      });
    }

    // 2. Logic-based "AI" Timetable Generation
    const schedule = [];
    
    // Helper to parse time string "HH:MM"
    const parseTime = (t) => {
      const [h, m] = t.split(':').map(Number);
      return h * 60 + m;
    };

    const formatTime = (minutes) => {
      const h = Math.floor(minutes / 60) % 24;
      const m = minutes % 60;
      const ampm = h >= 12 ? 'PM' : 'AM';
      const displayH = h % 12 || 12;
      return `${displayH}:${m.toString().padStart(2, '0')} ${ampm}`;
    };

    let currentTime = parseTime(wakeUpTime) + 30; // Start 30 mins after waking up
    const sleepMins = parseTime(sleepTime);
    const availableMins = (sleepMins > currentTime ? sleepMins - currentTime : (24 * 60 - currentTime) + sleepMins);
    
    const studyBlockMins = 90; // 1.5 hour blocks
    const breakMins = 15;
    const longBreakMins = 60;
    
    let studyHoursCount = 0;
    let subjectIndex = 0;

    // Fill slots until daily study hours or sleep time is reached
    while (studyHoursCount < dailyStudyHours && (currentTime + studyBlockMins) < sleepMins) {
      // Study Session
      schedule.push({
        time: formatTime(currentTime),
        task: `${subjects[subjectIndex % subjects.length]} Study`,
        type: 'study',
        subject: subjects[subjectIndex % subjects.length]
      });
      
      currentTime += studyBlockMins;
      studyHoursCount += 1.5;
      subjectIndex++;

      // Small Break
      if (studyHoursCount < dailyStudyHours) {
        schedule.push({
          time: formatTime(currentTime),
          task: 'Quick Break & Water',
          type: 'break'
        });
        currentTime += breakMins;
      }

      // Add a Revision/Practice session after every 2 study blocks
      if (subjectIndex % 2 === 0 && studyHoursCount < dailyStudyHours) {
         schedule.push({
          time: formatTime(currentTime),
          task: `Revision: ${subjects[(subjectIndex - 1) % subjects.length]}`,
          type: 'revision',
          subject: subjects[(subjectIndex - 1) % subjects.length]
        });
        currentTime += 45; // 45 min revision
        studyHoursCount += 0.75;

        // Long Break after Revision
        schedule.push({
          time: formatTime(currentTime),
          task: 'Meal / Long Break',
          type: 'break'
        });
        currentTime += longBreakMins;
      }
    }

    // Always add a wrap-up session
    schedule.push({
      time: formatTime(currentTime),
      task: 'Plan Tomorrow & Reflection',
      type: 'other'
    });

    // Save to DB
    const newTimetable = await Timetable.create({
      user: user._id,
      schedule
    });

    res.status(200).json({
      success: true,
      data: newTimetable,
      user
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// @desc    Get dashboard stats
// @route   GET /api/v1/planner/stats/:userId
exports.getStats = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    const timetables = await Timetable.find({ user: user._id }).sort('-date').limit(7);
    
    // Mock analytics for the chart
    const analytics = [
      { day: 'Mon', hours: 4 },
      { day: 'Tue', hours: 6 },
      { day: 'Wed', hours: 5 },
      { day: 'Thu', hours: 7 },
      { day: 'Fri', hours: 3 },
      { day: 'Sat', hours: 8 },
      { day: 'Sun', hours: 6 },
    ];

    res.status(200).json({
      success: true,
      streak: user.streak,
      analytics,
      recentTimetable: timetables[0]
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
