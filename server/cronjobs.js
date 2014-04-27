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
    var ran = 86400; //24 hours

    
    console.log('schedule tick. current time = ' + ts + 'I will get called again in ' + ran + ' second(s)');

  	process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:dnguyen@smtp.mailgun.org:587';

  	//console.log('now = ' + moment().format('MM/DD/YYYY h:mm:ss a'));
    //Meteor.call('dailyOpportunityReport');
    Meteor.call('dailyUserReport');

    //Create a new schedule before the old one gets deleted
    MyCron.addScheduleJob(ts + ran, recur);
  };

  //Call the recursive function for the first time
  recur();



/*
function dailyOpportunityReport() {
      console.log("dailyOpportunityReport");
   }
*/

