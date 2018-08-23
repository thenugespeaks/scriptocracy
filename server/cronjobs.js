Meteor.startup(function () {
        // my code here
        //process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:0t4gok0o04d8@smtp.mailgun.org:587';
        process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:m&9kDnORiJL0@smtp.mailgun.org:587';
        Accounts.emailTemplates.from = 'Verification Link';
        Accounts.urls.resetPassword = function(token) {
            //return Meteor.absoluteUrl('users/recover/#/' + token);
            return Meteor.absoluteUrl('users/recoverChangePwd/' + token);
        }
        SyncedCron.start();
        //Meteor.call('weeklyOppsReport', null);
        //Meteor.call('oppsReport', null, 'daily opps');
        //Meteor.call('oppsReport', null, '3 day opps');
        //Meteor.call('weeklyActorReport', null);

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

          //test - comment this out when deploying to prod
          //var found = ["Don Nguyen", "Jeff Daniels", "Emma Stone", "Tom Cruise", "Daniel Craig", "Idris Elba"];
          //Meteor.call('getActorRecsForEmail', found, 'thenugespeaks@gmail.com');
    });


//var MyWeeklyCron = new Cron(); //defaults to 1 minute

//link to documention for SyncedCron here: http://bunkat.github.io/later/parsers.html#overview

SyncedCron.add({
  name: 'My Weekly Cron',
  schedule: function(parser) {
    // parser is a later.parse object
    return parser.text('at 8:00 am on Fri');
  },
  job: function() {
      var d = new Date();
      console.log('********* WAKING UP AND CALLING WEEKLY REPORTS ' + d + ' ****************');
      process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:m&9kDnORiJL0@smtp.mailgun.org:587';
      Meteor.call('weeklyOppsReport', null);
      Meteor.call('weeklyActorReport', null);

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

//daily opps report
SyncedCron.add({
  name: 'My Daily Cron',
  schedule: function(parser) {
    // parser is a later.parse object
    return parser.text('at 8:00 am');
  },
  job: function() {
      var d = new Date();
      console.log('********* WAKING UP AND CALLING DAILY REPORTS ' + d + ' ****************');
      process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:m&9kDnORiJL0@smtp.mailgun.org:587';
      Meteor.call('oppsReport',  null, 'daily opps');
      Meteor.call('dailyWritingEmail',  null, 'daily');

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

//three day opps report
SyncedCron.add({
  name: 'My Daily Cron - 3 day opps',
  schedule: function(parser) {
    // parser is a later.parse object
    return parser.text('at 9:00 am');
  },
  job: function() {
      var d = new Date();
      console.log('********* WAKING UP AND CALLING DAILY REPORTS (3 day) ' + d + ' ****************');
      process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:m&9kDnORiJL0@smtp.mailgun.org:587';
      Meteor.call('oppsReport',  null, '3 day opps');

    var reportsLogAttributes = {
          dateSent: d,
          userId: "server admin",
          userEmail: "admin@scriptocracy.net",
          type: "cron: MyDailyCron",
          htmlBody: "********* WAKING UP AND CALLING DAILY REPORTS (3 day) " + d + " ****************"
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
