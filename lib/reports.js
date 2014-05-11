Meteor.methods({

 dailyOpportunityReport: function() {
      console.log("dailyOpportunityReport");

      var sendEmailOn = false;

      var opportunity = Opportunities.find({deadline: {"$gt": new Date()}})

	    var oppCount = 0;
	    opportunity.forEach(function (opp) {

	      //console.log("Here are your Opportunities coming up...");
	      //console.log("Opp " + oppCount + " = " + opp.title + " |deadline: " + opp.deadline + " | datesubmitted: " + opp.submitted);
	      
	      //lets do a datediff for each opportunity
	      var startDate = new Date();
	      var endDate = new Date(opp.deadline);

	      var ndays;	      

	      var tv1 = startDate.valueOf();  // msec since 1970
	      var tv2 = endDate.valueOf();

	      ndays = (tv2 - tv1) / 1000 / 86400;
	      ndays = Math.round(ndays - 0.5);

	      console.log("dateDIff = " + ndays);


	      //daycount off by 1.  29 days actually 30 days, etc
	      if (ndays == 29 || ndays == 9 || ndays == 6 || ndays == 0) {

	        console.log("opportunity deadline coming up")
	        var watchers = opp.watchers;
	        
	        if (watchers.length > 0)
	        {
	          //console.log("loop through array of userids and get email");

	          for (i = 0; i < watchers.length; i++){
	            var watcherID = watchers[i];
	            console.log("getting email for user " + watchers[i].userId);
	            var thisUser = Meteor.users.find({_id: watchers[i].userId});
	            var thisUser = Meteor.users.find({_id: watchers[i].userId}, {'username': true});
	            var thisUser = Meteor.users.findOne({_id: watchers[i].userId}, {'username': true});

	            //console.log("username " + thisUser.username);
	            //console.log("email body = " + 'Yo Nuge!  The deadline ('+moment(opp.deadline).format("MMM Do YYYY")+') for <strong>'+opp.title+'</strong> is coming up in ' + ndays + ' days!  <span style="color:red">Submit that play, bub!</span>');

	            //todo: wrap this in a method
	            var actualDays = ndays + 1;

	              if (sendEmailOn){
	            
	                  Email.send({
	                            to: thisUser.username,
	                        from: 'postmaster@scriptocracy.net',
	                        subject: '('+ thisUser.username + ') Upcoming deadline for ' + opp.title,
	                        text: 'Yo Nuge!  The deadline for ' + opp.title + ' is coming up in ' + actualDays + ' days!  Submit that play bub!',
	                        html: 'Yo Nuge!  The deadline ('+moment(opp.deadline).format("MMM Do YYYY")+') for <strong>'+opp.title+'</strong> is coming up in ' + actualDays + ' days!  <span style="color:red">Submit that play, bub!</span>'
	                        });
	                        console.log("email sent!");
	              
	            }
	          }
	        }
	        
	      }

	      oppCount += 1;
	    });
		return true;
   },
   dailyUserReport: function() {
      console.log("dailyUserReport");

      var sendEmailOn = true;

      var hostName = '';

      console.log('process.env.ROOT_URL = ' + process.env.ROOT_URL);

      /*
      //uncomment if testing on meteor.com
      if (process.env.ROOT_URL == 'http://localhost:3000/') {
      	hostName = process.env.ROOT_URL;
      } else {
      	hostName = process.env.ROOT_URL + '/';
      }*/

      hostName = process.env.ROOT_URL; //this is for localhost and modulus testing

      //get random quote
      var randomIndex = Math.floor(Math.random() * (WritingQuotes.find().count() - 0) + 1);	 
      var writingQuote = WritingQuotes.find({randomIndex: randomIndex});
      var txtWritingQuote = '';
      var cssEmail = "<style> h4{margin:0 0 8}h5{margin:0 0 10px}.quoteSource{color:gray}.quoteText{text-align:left;font-size:18px;font-family:Ubuntu,Helvetica,Arial,sans-serif!important}</style>";

      writingQuote.forEach(function (writingQuote) {

      	txtWritingQuote = 	"<span class='quoteText'>&ldquo;" + writingQuote.quotes + "&rdquo; <span><br><span class='quoteSource'>" + writingQuote.quoteSource + "</span><br><br>";

      });

      console.log("txtWritingQuote = " + txtWritingQuote);

      //get list of all users
      var users = Meteor.users.find({});

      users.forEach(function (users) {

      	//create email
      	var html = '';
      	var htmlOpps = '';

      	//for each user, get list of opportunities they are watching
      	console.log("email " + users.emails[0].address);
      	var opportunities = Opportunities.find({watchers: {userId: users._id}, deadline: {"$gt": new Date()}});

      	//var template = Assets.getText('email_templates/basic-email-template/basic.html');

      	var txtUpcomingOpps = "<h2>Upcoming</h2>";


      	if (opportunities.count() > 0) 
      	{
   
      		//template = template.replace('{{oppCount}}', opportunities.count());

      		opportunities.forEach(function (opp) 
      		{

			      //console.log("Here are your Opportunities coming up...");
			      console.log("Opp " + opp.title + " |deadline: " + opp.deadline + " | datesubmitted: " + opp.submitted);

			      var linkTitle = "<a href='"+ hostName + "opportunities/" + opp._id+"'>" + opp.title + "</a>"

			      console.log("linkTitle =" + linkTitle);

			      //generate add to google link  
			      var addCalendarLink = ' <a href="http://www.google.com/calendar/event?action=TEMPLATE&amp;dates='+moment(opp.deadline).format('YYYYMMDD')+'%2F'+moment(opp.deadline).add('d', 1).format('YYYYMMDD') + '&amp;text='+opp.title+'&amp;location&amp;details=Created with Scriptocracy.net&amp;add='+users.emails[0].address+'&amp;" target="_blank"> Add to calendar »</a>';
			      
			      htmlOpps = htmlOpps + '<h4>' + linkTitle + '</h4><h5>due in ' + moment(opp.deadline).fromNow(true) + ' (' + moment(opp.deadline).format('MM/DD/YYYY') + ')' +addCalendarLink+ '</h5><br>';
   					
	          });

      	}


      	//populate the email template with data
      	//template = template.replace('{{username}}', users.emails[0].address);
      	//template = template.replace('{{opportunities}}', htmlOpps);
      	var htmlBody = cssEmail + txtWritingQuote + txtUpcomingOpps + htmlOpps;

      	console.log("email body = " + htmlBody);


      	//send the report
      	if (sendEmailOn)
      	{
            
          Email.send({
                    to: users.emails[0].address,
                from: 'postmaster@scriptocracy.net',
                subject: 'Daily report for ('+ users.emails[0].address + ') ',
                text: '',
   				html: htmlBody
                });
                console.log("email sent!");
              
        };


      })
	return true;
	    
   },
   dateDiff: function(startDate, endDate){

	  console.log("calling dateDiff()");

	  var ndays;
	    var tv1 = startDate.valueOf();  // msec since 1970
	    var tv2 = endDate.valueOf();

	    ndays = (tv2 - tv1) / 1000 / 86400;
	    ndays = Math.round(ndays - 0.5);
	    return ndays;
	}


});


