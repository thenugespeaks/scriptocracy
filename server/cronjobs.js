Meteor.startup(function () {
        // my code here
        //process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:0t4gok0o04d8@smtp.mailgun.org:587';
        process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:m&9kDnORiJL0@smtp.mailgun.org:587';

        SyncedCron.start();

        //Meteor.call('weeklyUserReport');
        //Meteor.call('dailyUserReport');

        var d = new Date();

        var reportsLogAttributes = {
          dateSent: d,
          userId: "server admin",
          userEmail: "admin@scriptocracy.net",
          type: "cron: Cron Server Startup",
          htmlBody: "********* STARTUP - initial reports " + d + " ****************"
      };

        Meteor.call('reportsLog', reportsLogAttributes,
          function(error, id) {
            if (error) {
              //display error to user
              console.log(error.reason);
            }
          });
    });


//var MyWeeklyCron = new Cron(); //defaults to 1 minute

SyncedCron.add({
  name: 'My Weekly Cron',
  schedule: function(parser) {
    // parser is a later.parse object
    return parser.text('at 9:00 am on Mon');
  },
  job: function() {
      var d = new Date();
      console.log('********* WAKING UP AND CALLING WEEKLY REPORTS ' + d + ' ****************');
      process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:m&9kDnORiJL0@smtp.mailgun.org:587';
      Meteor.call('weeklyUserReport');

    var reportsLogAttributes = {
          dateSent: d,
          userId: "server admin",
          userEmail: "admin@scriptocracy.net",
          type: "cron: MyWeeklyCron",
          htmlBody: "********* WAKING UP AND CALLING WEEKLY REPORTS " + d + " ****************"
      }

      Meteor.call('reportsLog', reportsLogAttributes,
        function(error, id) {
          if (error) {
            //display error to user
            console.log(error.reason);
          }
        });
    return true;
  }
});

//link to documention for SyncedCron here: http://bunkat.github.io/later/parsers.html#overview

SyncedCron.add({
  name: 'My Weekly Cron',
  schedule: function(parser) {
    // parser is a later.parse object
    return parser.text('at 8:00 pm on Sun');
  },
  job: function() {
      var d = new Date();
      console.log('********* WAKING UP AND CALLING WEEKLY REPORTS ' + d + ' ****************');
      process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:m&9kDnORiJL0@smtp.mailgun.org:587';
      Meteor.call('weeklyUserReport');

    var reportsLogAttributes = {
          dateSent: d,
          userId: "server admin",
          userEmail: "admin@scriptocracy.net",
          type: "cron: MyWeeklyCron",
          htmlBody: "********* WAKING UP AND CALLING WEEKLY REPORTS " + d + " ****************"
      }

      Meteor.call('reportsLog', reportsLogAttributes,
        function(error, id) {
          if (error) {
            //display error to user
            console.log(error.reason);
          }
        });
    return true;
  }
});

SyncedCron.add({
  name: 'My Daily Cron',
  schedule: function(parser) {
    // parser is a later.parse object
    return parser.text('at 8:00 am except on Sat and Sun');
  },
  job: function() {
      var d = new Date();
      console.log('********* WAKING UP AND CALLING DAILY REPORTS ' + d + ' ****************');
      process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:m&9kDnORiJL0@smtp.mailgun.org:587';
      Meteor.call('dailyUserReport');

    var reportsLogAttributes = {
          dateSent: d,
          userId: "server admin",
          userEmail: "admin@scriptocracy.net",
          type: "cron: MyDailyCron",
          htmlBody: "********* WAKING UP AND CALLING DAILY REPORTS " + d + " ****************"
      }

      Meteor.call('reportsLog', reportsLogAttributes,
        function(error, id) {
          if (error) {
            //display error to user
            console.log(error.reason);
          }
        });
    return true;
  }
});

//
// MyWeeklyCron.addJob(10080, function() {
//     var d = new Date();
//     console.log('********* WAKING UP AND CALLING WEEKLY REPORTS ' + d + ' ****************');
//
//     var reportsLogAttributes = {
//       dateSent: d,
//       userId: "server admin",
//       userEmail: "admin@scriptocracy.net",
//       type: "cron: MyWeeklyCron",
//       htmlBody: "********* WAKING UP AND CALLING WEEKLY REPORTS " + d + " ****************"
//   };

    // Meteor.call('reportsLog', reportsLogAttributes,
    //   function(error, id) {
    //     if (error) {
    //       //display error to user
    //       console.log(error.reason);
    //     }
    //   });

    //process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:0t4gok0o04d8@smtp.mailgun.org:587';
  //   process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:m&9kDnORiJL0@smtp.mailgun.org:587';
  //
  //   Meteor.call('weeklyUserReport');
  //
  // });

// var MyDailyCron = new Cron(); //defaults to 1 minute
//
// MyDailyCron.addJob(1440, function() {
//     var d = new Date();
//     console.log('********* WAKING UP AND CALLING DAILY REPORTS ' + d + ' ****************');
//
//     var reportsLogAttributes = {
//       dateSent: d,
//       userId: "server admin",
//       userEmail: "admin@scriptocracy.net",
//       type: "cron: MyDailyCron",
//       htmlBody: "********* WAKING UP AND CALLING DAILY REPORTS " + d + " ****************"
//   };
//
//     Meteor.call('reportsLog', reportsLogAttributes,
//       function(error, id) {
//         if (error) {
//           //display error to user
//           console.log(error.reason);
//         }
//       });
//
//     //process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:0t4gok0o04d8@smtp.mailgun.org:587';
//     process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:m&9kDnORiJL0@smtp.mailgun.org:587';
//
//     Meteor.call('dailyUserReport');
//
//   });
