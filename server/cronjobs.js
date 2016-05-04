Meteor.startup(function () {
        // my code here
        //process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:0t4gok0o04d8@smtp.mailgun.org:587';
        process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:m&9kDnORiJL0@smtp.mailgun.org:587';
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


var MyWeeklyCron = new Cron(); //defaults to 1 minute

MyWeeklyCron.addJob(10080, function() {
    var d = new Date();
    console.log('********* WAKING UP AND CALLING WEEKLY REPORTS ' + d + ' ****************');

    var reportsLogAttributes = {
      dateSent: d,
      userId: "server admin",
      userEmail: "admin@scriptocracy.net",
      type: "cron: MyWeeklyCron",
      htmlBody: "********* WAKING UP AND CALLING WEEKLY REPORTS " + d + " ****************"
  };

    Meteor.call('reportsLog', reportsLogAttributes,
      function(error, id) {
        if (error) {
          //display error to user
          console.log(error.reason);
        }
      });

    //process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:0t4gok0o04d8@smtp.mailgun.org:587';
    process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:m&9kDnORiJL0@smtp.mailgun.org:587';

    Meteor.call('weeklyUserReport');

  });

var MyDailyCron = new Cron(); //defaults to 1 minute

MyDailyCron.addJob(1440, function() {
    var d = new Date();
    console.log('********* WAKING UP AND CALLING DAILY REPORTS ' + d + ' ****************');

    var reportsLogAttributes = {
      dateSent: d,
      userId: "server admin",
      userEmail: "admin@scriptocracy.net",
      type: "cron: MyDailyCron",
      htmlBody: "********* WAKING UP AND CALLING DAILY REPORTS " + d + " ****************"
  };

    Meteor.call('reportsLog', reportsLogAttributes,
      function(error, id) {
        if (error) {
          //display error to user
          console.log(error.reason);
        }
      });

    //process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:0t4gok0o04d8@smtp.mailgun.org:587';
    process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:m&9kDnORiJL0@smtp.mailgun.org:587';

    Meteor.call('dailyUserReport');

  });

/*
var QuickCron = new Cron(100);

QuickCron.addJob(100, function() {
    console.log('********* CRON TEST ****************');

  });
*/

/*
var MyCron = new Cron(100);

//Get the current unix time in seconds
var ts = Math.round((new Date()).getTime() / 1000);

//The recursive function
var recur = function() {

    //Get the current unix time in seconds
    var ts = Math.round((new Date()).getTime() / 1000);

    //Getting a random number
    //var ran = Math.round(Math.random()*100)
    //var ran = 60; //1mins
    //var ran = 300;
    var ran = 86400; //24 hours


    console.log('schedule tick. current time = ' + ts + 'I will get called again in ' + ran + ' second(s)');

  	process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:dnguyen@smtp.mailgun.org:587';

  	//console.log('now = ' + moment().format('MM/DD/YYYY h:mm:ss a'));
    //Meteor.call('dailyOpportunityReport');

    //get today's date and compare to last ran
    Meteor.call('dailyUserReport');

    //Create a new schedule before the old one gets deleted
    //MyCron.addScheduleJob(ts + ran, recur);

  };

  //Call the recursive function for the first time
  recur();

*/
