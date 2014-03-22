var MyCron = new Cron(100);

var sendEmailOn = false;

//Get the current unix time in seconds
var ts = Math.round((new Date()).getTime() / 1000);

//The recursive function
var recur = function() {

  //Get the current unix time in seconds
  var ts = Math.round((new Date()).getTime() / 1000);

  //Getting a random number
  var ran = Math.round(Math.random()*10)
  
    //console.log('schedule tick. I will get called again in ' + ran + ' second(s) and opps = ' + opportunity.title);

	process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:dnguyen@smtp.mailgun.org:587';

	//console.log('now = ' + moment().format('MM/DD/YYYY h:mm:ss a'));

var opportunity = Opportunities.find({deadline: {"$gt": new Date()}})

    var oppCount = 0;
    opportunity.forEach(function (opp) {

      console.log("Here are your Opportunities coming up...");
      console.log("Opp " + oppCount + " = " + opp.title + " |deadline: " + opp.deadline + " | datesubmitted: " + opp.submitted);
      
      //lets do a datediff for each opportunity
      var startDate = new Date();
      var endDate = new Date(opp.deadline);

      var ndays;
      var tv1 = startDate.valueOf();  // msec since 1970
      var tv2 = endDate.valueOf();

      ndays = (tv2 - tv1) / 1000 / 86400;
      ndays = Math.round(ndays - 0.5);

      console.log("dateDIff = " + ndays);

      if (ndays >= 50) {

        console.log("opportunity deadline coming up")
        var watchers = opp.watchers;
        
        if (watchers.length > 0)
        {
          console.log("loop through array of userids and get email");

          for (i = 0; i < watchers.length; i++){
            var watcherID = watchers[i];
            console.log("getting email for user " + watchers[i]);
            //var thisUser = Meteor.users.find({_id: watchers[i]});
            //var thisUser = Meteor.users.find({_id: watchers[i]}, {'username': true});
            var thisUser = Meteor.users.findOne({_id: watchers[i]}, {'username': true});

            console.log("username " + thisUser.username);
            console.log("email body = " + 'Yo Nuge!  The deadline ('+moment(opp.deadline).format("MMM Do YYYY")+') for <strong>'+opp.title+'</strong> is coming up in ' + ndays + ' days!  <span style="color:red">Submit that play, bub!</span>');

            //todo: wrap this in a method
              if (sendEmailOn){
            
                  Email.send({
                            to: thisUser.username,
                        from: 'postmaster@scriptocracy.net',
                        subject: 'Upcoming deadline for ' + opp.title,
                        text: 'Yo Nuge!  The deadline for ' + opp.title + ' is coming up in ' + ndays + ' days!  Submit that play bub!',
                        html: 'Yo Nuge!  The deadline ('+moment(opp.deadline).format("MMM Do YYYY")+') for <strong>'+opp.title+'</strong> is coming up in ' + ndays + ' days!  <span style="color:red">Submit that play, bub!</span>'
                        });
                        console.log("email sent!");
              
            }
          }
        }
        
      }

      

      oppCount += 1;
    });


    //Create a new schedule before the old one gets deleted
    MyCron.addScheduleJob(ts + ran, recur);
  };

  //Call the recursive function for the first time
  recur();


function dateDiff(startDate, endDate){

  console.log("calling dateDiff()");

  var ndays;
    var tv1 = startDate.valueOf();  // msec since 1970
    var tv2 = endDate.valueOf();

    ndays = (tv2 - tv1) / 1000 / 86400;
    ndays = Math.round(ndays - 0.5);
    return ndays;
}

