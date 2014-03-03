var MyCron = new Cron(100);

  //Get the current unix time in seconds
  var ts = Math.round((new Date()).getTime() / 1000);

  //The recursive function
  var recur = function() {

    //Get the current unix time in seconds
    var ts = Math.round((new Date()).getTime() / 1000);

    //Getting a random number
    var ran = Math.round(Math.random()*10)
  
    //console.log('schedule tick. I will get called again in ' + ran + ' second(s) and opps = ' + opportunity.title);

     
var sendEmailOn = false;

	console.log("getting ready to send email!");
	process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:dnguyen@smtp.mailgun.org:587';

	console.log('now = ' + moment().format('MM/DD/YYYY h:mm:ss a'));

var opportunity = Opportunities.find({});

    var oppCount = 0;
    opportunity.forEach(function (opp) {
      console.log("Opp " + oppCount + " = " + opp.title + " | " + opp.deadline + " | " + opp.submitted + " | " + opp.url);
      
      //todo: wrap this in a method
      if (sendEmailOn){

        if (opp.deadline == moment().format('MM/DD/YYYY'))
        {
        
          Email.send({
                    to: 'thenugespeaks@gmail.com',
                from: 'postmaster@scriptocracy.net',
                subject: 'Today is the deadline for ' + opp.title,
                text: 'Yo Nuge!  The deadline for ' + opp.title + ' is here!  Submit that play bub!',
                html: 'Yo Nuge!  The deadline ('+opp.deadline+') for <strong>'+opp.title+'</strong> is here!  <span style="color:red">Submit that play, bub!</span>'
                });
                console.log("email sent!");
      }
    }

      oppCount += 1;
    });


    //Create a new schedule before the old one gets deleted
    MyCron.addScheduleJob(ts + ran, recur);
  };

  //Call the recursive function for the first time
  recur();


