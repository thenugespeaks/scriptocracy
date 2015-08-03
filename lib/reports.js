Meteor.methods({
/*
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
   */
   reportBroker: function(reportMode) {

   },
   dailyUserReport: function() {
      console.log("Processing dailyUserReport for " + new Date());

      var sendEmailOn = false;

      var hostName = '';
      var isLocal = false;
      var hasOpps = false;

      console.log('process.env.ROOT_URL = ' + process.env.ROOT_URL);


      //uncomment if testing on meteor.com

      if (process.env.ROOT_URL == 'http://localhost:3000/') {
        sendEmailOn = false;
        isLocal = true;
      } else {
        isLocal = false;
        sendEmailOn = process.env.SEND_EMAIL;
        console.log('process.env.SEND_EMAIL = ' + process.env.SEND_EMAIL);
      }


      hostName = process.env.ROOT_URL; //this is for localhost and modulus testing

      //get random quote
      var randomIndex = Math.floor(Math.random() * (WritingQuotes.find().count() - 0) + 1);
      var writingQuote = WritingQuotes.find({randomIndex: randomIndex});
      var txtWritingQuote = '';
      //var cssEmail = "<style> h4{margin:0 0 8}h5{margin:0 0 10px}.quoteSource{color:gray}.quoteText{text-align:left;font-size:18px;font-family:Ubuntu,Helvetica,Arial,sans-serif!important}" +
        // ".email-due-date{background-color: #0066dd;font-family:'Helvetica Neue',Arial,sans-serif;font-size:14px;line-height:18px;padding-left:7px;padding-right:7px;padding-top:4px;padding-bottom:4px;margin-left:8px;margin-right:3px;font-weight:bold;border-radius:3px;background:#0066dd;color:white;}.email-calendar-link{background-color:#eaeaea;font-family:'Helvetica Neue',Arial,sans-serif;font-size:14px;line-height:18px;padding-left:7px;padding-right:7px;padding-top:4px;padding-bottom:4px;margin-left:3px;margin-right:18px;border:1px solid #d1d1d1;font-weight:bold;border-radius:3px;background:#eaeaea;}.email-calendar-link a{text-decoration:none;color:#222222;}.email-masthead{color:#428bca;font-family:'Helvetica Neue',Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:28px;line-height:15px;}.email-writing-quote{color:#222222;font-family:'Helvetica Neue',Arial,sans-serif;font-size:16px;line-height:18px;text-align:left;padding:8px 15px 8px 15px;background-color:#EBE8E9;}.email-footer{padding:0px 15px 15px 15px;font-family:'Helvetica Neue',Arial,sans-serif;text-align:left;color:#999999;font-size:12px;line-height:16px;text-decoration:none;border-bottom:1px #e0e7f0 solid;}.email-opp-link{font-family:'Helvetica Neue',Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:18px;line-height:15px;}</style>";

      writingQuote.forEach(function (writingQuote) {

        txtWritingQuote =   "<div style='color:#222222;font-family:Helvetica Neue,Arial,sans-serif;font-size:16px;line-height:18px;text-align:left;padding:8px 15px 8px 15px;background-color:#EBE8E9;'>&ldquo;" + writingQuote.quotes + "&rdquo; <br><br><span class='quoteSource'>- " + writingQuote.quoteSource + "</span></div><br><br>";

      });

      //console.log("txtWritingQuote = " + txtWritingQuote);

      //get list of all users
      var users = Meteor.users.find({});

      users.forEach(function (users) {

				if (users.emailSubscription != false) {

        //create email
        var html = '';
        var htmlOpps = '';

        //for each user, get list of opportunities they are watching
        //console.log("email " + users.emails[0].address);
        var d = new Date();
        var d2 = new Date();
        d.setDate(d.getDate());
        d2.setDate(d.getDate()+2);

        console.log("getOpps due between: " + d.toISOString() + " and " + d2.toISOString());
        var opportunities = Opportunities.find({watchers: {userId: users._id}, deadline: {"$gte": d, "$lte": d2}}, {sort: ["deadline", "desc"]});

        //var template = Assets.getText('email_templates/basic-email-template/basic.html');

        var txtUpcomingOpps = "<h2 style='font-family:Helvetica Neue,Arial,sans-serif;'>These are due today/tomorrow!</h2>";


        if (opportunities.count() > 0)
        {
          hasOpps = true;
          console.log("fetching daily opp for user " + users._id);

          //template = template.replace('{{oppCount}}', opportunities.count());

          opportunities.forEach(function (opp)
          {

            //console.log("Here are your Opportunities coming up...");
            //console.log("Opp " + opp.title + " |deadline: " + opp.deadline + " | datesubmitted: " + opp.submitted);

            var linkTitle = "<a style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:18px;line-height:15px;margin-left:5px' href='"+ hostName + "opportunities/opportunity_page/" + opp._id+"'>" + opp.title + "</a>"

            //console.log("linkTitle =" + linkTitle);

            //generate add to google link
            var addCalendarLink = '<span style="background-color:#eaeaea;font-family:Helvetica Neue,Arial,sans-serif;font-size:14px;line-height:18px;padding-left:7px;padding-right:7px;padding-top:4px;padding-bottom:4px;margin-left:40px;margin-right:1px;border:1px solid #d1d1d1;font-weight:bold;border-radius:3px;background:#eaeaea;">' +
               ' <a style="text-decoration: none;color:#222222;" href="http://www.google.com/calendar/event?action=TEMPLATE&amp;dates='+
               moment(opp.deadline).format('YYYYMMDD')+'%2F'+moment(opp.deadline).add('d', 1).format('YYYYMMDD') + '&amp;text='+opp.title+'&amp;location&amp;details=Created with Scriptocracy.net&amp;add='+users.emails[0].address+'&amp;" target="_blank">+ Calendar</a></span>';

            htmlOpps = htmlOpps + '<h4>' + linkTitle + '</h4>' + addCalendarLink +
               '<span style="font-family:Helvetica Neue,Arial,sans-serif;font-size:14px;line-height:18px;padding-left:7px;padding-right:7px;padding-top:4px;padding-bottom:4px;margin-left:1px;margin-right:3px;font-weight:bold;border-radius:3px;"> due in ' + moment(opp.deadline).fromNow(true) + ' (' + moment(opp.deadline).format('MM/DD/YYYY') + ') </span><br><br>';


            });

            //populate the email template with data
            //template = template.replace('{{username}}', users.emails[0].address);
            //template = template.replace('{{opportunities}}', htmlOpps);

           var txtEmailFooter = "<br><div style='padding:0px 15px 15px 15px;font-family:Helvetica Neue,Arial,sans-serif;text-align:left;color:#999999;font-size:12px;line-height:16px;text-decoration:none;border-bottom:1px #e0e7f0 solid;'>" +
              "You are receiving this e-mail because you are using the Scriptocracy service.  If you would like to stop receiving these e-mails or change the frequency of e-mails, please visit: " +
              "<a href='"+ hostName + "usersettings/emailsubscription/" + "' target='_blank'>Update your email subscription</a></div>";


           var htmlBody = '<div><a href="'+hostName+'" style="color:#428bca;font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:28px;line-height:15px;" target="_blank">Scriptocracy</a></div><br>' +
           txtWritingQuote + txtUpcomingOpps + htmlOpps + txtEmailFooter;


          //send the report
          if (sendEmailOn == "true" || sendEmailOn == true)
          {
            if (hasOpps == true)
            {
              console.log("user had daily report");
              console.log("email body = " + htmlBody);

              Email.send({
                        to: users.emails[0].address,
                    from: 'postmaster@scriptocracy.net',
                    subject: 'Final deadline alert for '+ moment(new Date()).format('MM-DD-YYYY'),
                    text: '',
              html: htmlBody
                    });
                    console.log("email sent!");

            }

            //reset hasOpps flag
            hasOpps = false;

          };

          var reportsLogAttributes = users._id + "-" + users.emails[0].address + "-" + htmlBody;
          //Call reportsLog(reportsLogAttributes);

          //console.log('reportsLogAttributes = ' + reportsLogAttributes);

          var reportsLogAttributes = {
            dateSent: new Date(),
            userId: users._id,
            userEmail: users.emails[0].address,
            htmlBody: htmlBody

        };

        if (isLocal == false)
        {
          console.log("inserting reprotslog record for " + users.emails[0].address + "html: " + htmlBody);
          Meteor.call('reportsLog', reportsLogAttributes,
            function(error, id) {
              if (error) {
                //display error to user
                console.log(error.reason);
              }
            });
        }

        }
        //sss

					}//end of if statement: users.emailSubscription

      })

  return true;

   },
   weeklyUserReport: function() {
      console.log("Processing weeklyUserReport for " + new Date());

      var sendEmailOn = false;

      var hostName = '';
      var isLocal = false;
      var hasOpps = false;

      console.log('process.env.ROOT_URL = ' + process.env.ROOT_URL);


      //uncomment if testing on meteor.com
      if (process.env.ROOT_URL == 'http://localhost:3000/') {
      	sendEmailOn = false;
        isLocal = true;
      } else {
        isLocal = false;
      	sendEmailOn = process.env.SEND_EMAIL;
        console.log('weeklyUserReport: process.env.SEND_EMAIL = ' + process.env.SEND_EMAIL);
      }

      hostName = process.env.ROOT_URL; //this is for localhost and modulus testing

      //get random quote
      var randomIndex = Math.floor(Math.random() * (WritingQuotes.find().count() - 0) + 1);
      var writingQuote = WritingQuotes.find({randomIndex: randomIndex});
      var txtWritingQuote = '';
      //var cssEmail = "<style> h4{margin:0 0 8}h5{margin:0 0 10px}.quoteSource{color:gray}.quoteText{text-align:left;font-size:18px;font-family:Ubuntu,Helvetica,Arial,sans-serif!important}" +
        // ".email-due-date{background-color: #0066dd;font-family:'Helvetica Neue',Arial,sans-serif;font-size:14px;line-height:18px;padding-left:7px;padding-right:7px;padding-top:4px;padding-bottom:4px;margin-left:8px;margin-right:3px;font-weight:bold;border-radius:3px;background:#0066dd;color:white;}.email-calendar-link{background-color:#eaeaea;font-family:'Helvetica Neue',Arial,sans-serif;font-size:14px;line-height:18px;padding-left:7px;padding-right:7px;padding-top:4px;padding-bottom:4px;margin-left:3px;margin-right:18px;border:1px solid #d1d1d1;font-weight:bold;border-radius:3px;background:#eaeaea;}.email-calendar-link a{text-decoration:none;color:#222222;}.email-masthead{color:#428bca;font-family:'Helvetica Neue',Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:28px;line-height:15px;}.email-writing-quote{color:#222222;font-family:'Helvetica Neue',Arial,sans-serif;font-size:16px;line-height:18px;text-align:left;padding:8px 15px 8px 15px;background-color:#EBE8E9;}.email-footer{padding:0px 15px 15px 15px;font-family:'Helvetica Neue',Arial,sans-serif;text-align:left;color:#999999;font-size:12px;line-height:16px;text-decoration:none;border-bottom:1px #e0e7f0 solid;}.email-opp-link{font-family:'Helvetica Neue',Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:18px;line-height:15px;}</style>";

      writingQuote.forEach(function (writingQuote) {

      	txtWritingQuote = 	"<div style='color:#222222;font-family:Helvetica Neue,Arial,sans-serif;font-size:16px;line-height:18px;text-align:left;padding:8px 15px 8px 15px;background-color:#EBE8E9;'>&ldquo;" + writingQuote.quotes + "&rdquo; <br><br><span class='quoteSource'>- " + writingQuote.quoteSource + "</span></div><br><br>";

      });


      //get list of all users
      var users = Meteor.users.find({});

      users.forEach(function (users) {

				if (users.emailSubscription != false) {



      	//create email
      	var html = '';
      	var htmlOpps = '';
        var htmlWeeklyOpp = '';
        var htmlWeeklyOpps = '';


//********* get past week's new opps ***********

        var d = new Date();
        d.setDate(d.getDate()-7);
        var d2 = new Date();
        d2.setDate(d2.getDate()-2);

        var weeklyOpps = Opportunities.find({ $and: [{ submitted: {$gte: d}, deadline: {$gte: d2}},{ $or: [{userId: users._id}, {createdByAdmin: '1'}]}] });

        var txtNewWeeklyOppsHeader = "";

        if (weeklyOpps.count() > 0)
        {
            txtNewWeeklyOppsHeader = "<h4 style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:22px;line-height:15px;margin-left:5px'>New Opportunities this past week</h4>";

          weeklyOpps.forEach(function (weekOpp)
          {
             var weeklyOppTitle = "<a style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:18px;line-height:15px;margin-left:5px' href='"+ hostName + "opportunities/opportunity_page/" + weekOpp._id+"'>" + weekOpp.title + "</a><br>";
             var weeklyOppDateSubmitted =  "<span style='font-family:Helvetica Neue,Arial,sans-serif;font-size: 12px;color: grey;''>&nbsp;&nbsp;posted "+moment(weekOpp.submitted).fromNow(true)+"</span><br><br>";
              htmlWeeklyOpp = htmlWeeklyOpp + weeklyOppTitle + weeklyOppDateSubmitted;
          });

        }
        htmlWeeklyOpps = txtNewWeeklyOppsHeader + htmlWeeklyOpp;

// ********** END NEW WEEKLY OPPS ************

      	//for each user, get list of opportunities they are watching
      	//console.log("email " + users.emails[0].address);
      	var opportunities = Opportunities.find({watchers: {userId: users._id}, deadline: {"$gt": new Date()}}, {sort: ["deadline", "desc"]});

      	//var template = Assets.getText('email_templates/basic-email-template/basic.html');

      	var txtUpcomingOpps = "<h2>Upcoming</h2>";


      	if (opportunities.count() > 0)
      	{
          hasOpps = true;
          console.log("fetching weekly opp for user " + users._id);

      		//template = template.replace('{{oppCount}}', opportunities.count());

      		opportunities.forEach(function (opp)
      		{

			      var linkTitle = "<a style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:18px;line-height:15px;margin-left:5px' href='"+ hostName + "opportunities/opportunity_page/" + opp._id+"'>" + opp.title + "</a>"

			      //generate add to google link
			      var addCalendarLink = '<span style="background-color:#eaeaea;font-family:Helvetica Neue,Arial,sans-serif;font-size:14px;line-height:18px;padding-left:7px;padding-right:7px;padding-top:4px;padding-bottom:4px;margin-left:40px;margin-right:1px;border:1px solid #d1d1d1;font-weight:bold;border-radius:3px;background:#eaeaea;">' +
               ' <a style="text-decoration: none;color:#222222;" href="http://www.google.com/calendar/event?action=TEMPLATE&amp;dates='+
               moment(opp.deadline).format('YYYYMMDD')+'%2F'+moment(opp.deadline).add('d', 1).format('YYYYMMDD') + '&amp;text='+opp.title+'&amp;location&amp;details=Created with Scriptocracy.net&amp;add='+users.emails[0].address+'&amp;" target="_blank">+ Calendar</a></span>';

			      htmlOpps = htmlOpps + '<h4>' + linkTitle + '</h4>' + addCalendarLink +
               '<span style="font-family:Helvetica Neue,Arial,sans-serif;font-size:14px;line-height:18px;padding-left:7px;padding-right:7px;padding-top:4px;padding-bottom:4px;margin-left:1px;margin-right:3px;font-weight:bold;border-radius:3px;"> due in ' + moment(opp.deadline).fromNow(true) + ' (' + moment(opp.deadline).format('MM/DD/YYYY') + ') </span><br><br>';

	          });

      	}


      	//populate the email template with data
      	//template = template.replace('{{username}}', users.emails[0].address);
      	//template = template.replace('{{opportunities}}', htmlOpps);

        var txtDeadlineHeader = "<h4 style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:22px;line-height:15px;margin-left:5px'>Upcoming Deadlines</h4>"

         var txtEmailFooter = "<br><div style='padding:0px 15px 15px 15px;font-family:Helvetica Neue,Arial,sans-serif;text-align:left;color:#999999;font-size:12px;line-height:16px;text-decoration:none;border-bottom:1px #e0e7f0 solid;'>" +
            "You are receiving this e-mail because you are using the Scriptocracy service.  If you would like to stop receiving these e-mails or change the frequency of e-mails, please visit: " +
            "<a href='"+ hostName + "usersettings/emailsubscription/" + "' target='_blank'>Update your email subscription</a></div>";


         var htmlBody = '<div><a href="'+hostName+'" style="color:#428bca;font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:28px;line-height:15px;" target="_blank">Scriptocracy</a></div><br>' +
         txtWritingQuote + htmlWeeklyOpps + txtDeadlineHeader + htmlOpps + txtEmailFooter;


        //send the report
      	if (sendEmailOn == "true" || sendEmailOn == true)
      	{
          if (hasOpps == true)
          {

            console.log("user has weeklyOpps. Send email report");
            console.log("email body = " + htmlBody);

              Email.send({
                    to: users.emails[0].address,
                from: 'postmaster@scriptocracy.net',
                subject: 'Your weekly report for '+ moment(new Date()).format('MM-DD-YYYY'),
                text: '',
          html: htmlBody
                });
                console.log("email sent!");

                //reset hasOpps flag
                hasOpps = false;

          }


        };

        var reportsLogAttributes = users._id + "-" + users.emails[0].address + "-" + htmlBody;
        //Call reportsLog(reportsLogAttributes);

        //console.log('reportsLogAttributes = ' + reportsLogAttributes);

        var reportsLogAttributes = {
          dateSent: new Date(),
          userId: users._id,
          userEmail: users.emails[0].address,
          htmlBody: htmlBody

      };

      if (isLocal == false)
      {
        console.log("inserting reprotslog record for " + users.emails[0].address);
        Meteor.call('reportsLog', reportsLogAttributes,
          function(error, id) {
            if (error) {
              //display error to user
              console.log(error.reason);
            }
          });
      }

				}//end of if statement: users.emailSubscription

      })


	return true;
//end weekly report

   },
   weeklyUserReport2: function() {

     /*problem - users can get deadline alerts for opportunities they are
     watching and have not submitted to
     and they can get deadlines alerts for opps they have assigned to scripts -
     if assigned opps then check if oppstatus is watching, if true then remind user

     should new logic be this:
       Two sections?
       1. Unassigned Opps watching
       2. Assigned Opps still watching but not submitted

        select * users that have email notifications on
        within those users, g

     */
      console.log("Processing weeklyUserReport for " + new Date());

      var sendEmailOn = false;

      var hostName = '';
      var isLocal = false;
      var hasOpps = false;

      console.log('process.env.ROOT_URL = ' + process.env.ROOT_URL);


      //uncomment if testing on meteor.com
      if (process.env.ROOT_URL == 'http://localhost:3000/') {
        sendEmailOn = false;
        isLocal = true;
      } else {
        isLocal = false;
        sendEmailOn = process.env.SEND_EMAIL;
        console.log('weeklyUserReport: process.env.SEND_EMAIL = ' + process.env.SEND_EMAIL);
      }

      hostName = process.env.ROOT_URL; //this is for localhost and modulus testing

      //get random quote
      var randomIndex = Math.floor(Math.random() * (WritingQuotes.find().count() - 0) + 1);
      var writingQuote = WritingQuotes.find({randomIndex: randomIndex});
      var txtWritingQuote = '';
      //var cssEmail = "<style> h4{margin:0 0 8}h5{margin:0 0 10px}.quoteSource{color:gray}.quoteText{text-align:left;font-size:18px;font-family:Ubuntu,Helvetica,Arial,sans-serif!important}" +
        // ".email-due-date{background-color: #0066dd;font-family:'Helvetica Neue',Arial,sans-serif;font-size:14px;line-height:18px;padding-left:7px;padding-right:7px;padding-top:4px;padding-bottom:4px;margin-left:8px;margin-right:3px;font-weight:bold;border-radius:3px;background:#0066dd;color:white;}.email-calendar-link{background-color:#eaeaea;font-family:'Helvetica Neue',Arial,sans-serif;font-size:14px;line-height:18px;padding-left:7px;padding-right:7px;padding-top:4px;padding-bottom:4px;margin-left:3px;margin-right:18px;border:1px solid #d1d1d1;font-weight:bold;border-radius:3px;background:#eaeaea;}.email-calendar-link a{text-decoration:none;color:#222222;}.email-masthead{color:#428bca;font-family:'Helvetica Neue',Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:28px;line-height:15px;}.email-writing-quote{color:#222222;font-family:'Helvetica Neue',Arial,sans-serif;font-size:16px;line-height:18px;text-align:left;padding:8px 15px 8px 15px;background-color:#EBE8E9;}.email-footer{padding:0px 15px 15px 15px;font-family:'Helvetica Neue',Arial,sans-serif;text-align:left;color:#999999;font-size:12px;line-height:16px;text-decoration:none;border-bottom:1px #e0e7f0 solid;}.email-opp-link{font-family:'Helvetica Neue',Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:18px;line-height:15px;}</style>";

      writingQuote.forEach(function (writingQuote) {

        txtWritingQuote = 	"<div style='color:#222222;font-family:Helvetica Neue,Arial,sans-serif;font-size:16px;line-height:18px;text-align:left;padding:8px 15px 8px 15px;background-color:#EBE8E9;'>&ldquo;" + writingQuote.quotes + "&rdquo; <br><br><span class='quoteSource'>- " + writingQuote.quoteSource + "</span></div><br><br>";

      });


      //get list of all users
      var users = Meteor.users.find({});

      users.forEach(function (users) {

        if (users.emailSubscription != false) {



        //create email
        var html = '';
        var htmlOpps = '';
        var htmlWeeklyOpp = '';
        var htmlWeeklyOpps = '';


//********* get past week's new opps ***********

        var d = new Date();
        d.setDate(d.getDate()-7);
        var d2 = new Date();
        d2.setDate(d2.getDate()-2);

        var weeklyOpps = Opportunities.find({ $and: [{ submitted: {$gte: d}, deadline: {$gte: d2}},{ $or: [{userId: users._id}, {createdByAdmin: '1'}]}] });

        var txtNewWeeklyOppsHeader = "";

        if (weeklyOpps.count() > 0)
        {
            txtNewWeeklyOppsHeader = "<h4 style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:22px;line-height:15px;margin-left:5px'>New Opportunities this past week</h4>";

          weeklyOpps.forEach(function (weekOpp)
          {
             var weeklyOppTitle = "<a style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:18px;line-height:15px;margin-left:5px' href='"+ hostName + "opportunities/opportunity_page/" + weekOpp._id+"'>" + weekOpp.title + "</a><br>";
             var weeklyOppDateSubmitted =  "<span style='font-family:Helvetica Neue,Arial,sans-serif;font-size: 12px;color: grey;''>&nbsp;&nbsp;posted "+moment(weekOpp.submitted).fromNow(true)+"</span><br><br>";
              htmlWeeklyOpp = htmlWeeklyOpp + weeklyOppTitle + weeklyOppDateSubmitted;
          });

        }
        htmlWeeklyOpps = txtNewWeeklyOppsHeader + htmlWeeklyOpp;

// ********** END NEW WEEKLY OPPS ************

        //for each user, get list of opportunities they are watching
        //console.log("email " + users.emails[0].address);
        var opportunities = Opportunities.find({watchers: {userId: users._id}, deadline: {"$gt": new Date()}}, {sort: ["deadline", "desc"]});

        //var template = Assets.getText('email_templates/basic-email-template/basic.html');

        var txtUpcomingOpps = "<h2>Upcoming</h2>";


        if (opportunities.count() > 0)
        {
          hasOpps = true;
          console.log("fetching weekly opp for user " + users._id);

          //template = template.replace('{{oppCount}}', opportunities.count());

          opportunities.forEach(function (opp)
          {

            var linkTitle = "<a style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:18px;line-height:15px;margin-left:5px' href='"+ hostName + "opportunities/opportunity_page/" + opp._id+"'>" + opp.title + "</a>"

            //generate add to google link
            var addCalendarLink = '<span style="background-color:#eaeaea;font-family:Helvetica Neue,Arial,sans-serif;font-size:14px;line-height:18px;padding-left:7px;padding-right:7px;padding-top:4px;padding-bottom:4px;margin-left:40px;margin-right:1px;border:1px solid #d1d1d1;font-weight:bold;border-radius:3px;background:#eaeaea;">' +
               ' <a style="text-decoration: none;color:#222222;" href="http://www.google.com/calendar/event?action=TEMPLATE&amp;dates='+
               moment(opp.deadline).format('YYYYMMDD')+'%2F'+moment(opp.deadline).add('d', 1).format('YYYYMMDD') + '&amp;text='+opp.title+'&amp;location&amp;details=Created with Scriptocracy.net&amp;add='+users.emails[0].address+'&amp;" target="_blank">+ Calendar</a></span>';

            htmlOpps = htmlOpps + '<h4>' + linkTitle + '</h4>' + addCalendarLink +
               '<span style="font-family:Helvetica Neue,Arial,sans-serif;font-size:14px;line-height:18px;padding-left:7px;padding-right:7px;padding-top:4px;padding-bottom:4px;margin-left:1px;margin-right:3px;font-weight:bold;border-radius:3px;"> due in ' + moment(opp.deadline).fromNow(true) + ' (' + moment(opp.deadline).format('MM/DD/YYYY') + ') </span><br><br>';

            });

        }


        //populate the email template with data
        //template = template.replace('{{username}}', users.emails[0].address);
        //template = template.replace('{{opportunities}}', htmlOpps);

        var txtDeadlineHeader = "<h4 style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:22px;line-height:15px;margin-left:5px'>Upcoming Deadlines</h4>"

         var txtEmailFooter = "<br><div style='padding:0px 15px 15px 15px;font-family:Helvetica Neue,Arial,sans-serif;text-align:left;color:#999999;font-size:12px;line-height:16px;text-decoration:none;border-bottom:1px #e0e7f0 solid;'>" +
            "You are receiving this e-mail because you are using the Scriptocracy service.  If you would like to stop receiving these e-mails or change the frequency of e-mails, please visit: " +
            "<a href='"+ hostName + "usersettings/emailsubscription/" + "' target='_blank'>Update your email subscription</a></div>";


         var htmlBody = '<div><a href="'+hostName+'" style="color:#428bca;font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:28px;line-height:15px;" target="_blank">Scriptocracy</a></div><br>' +
         txtWritingQuote + htmlWeeklyOpps + txtDeadlineHeader + htmlOpps + txtEmailFooter;


        //send the report
        if (sendEmailOn == "true" || sendEmailOn == true)
        {
          if (hasOpps == true)
          {

            console.log("user has weeklyOpps. Send email report");
            console.log("email body = " + htmlBody);

              Email.send({
                    to: users.emails[0].address,
                from: 'postmaster@scriptocracy.net',
                subject: 'Your weekly report for '+ moment(new Date()).format('MM-DD-YYYY'),
                text: '',
          html: htmlBody
                });
                console.log("email sent!");

                //reset hasOpps flag
                hasOpps = false;

          }


        };

        var reportsLogAttributes = users._id + "-" + users.emails[0].address + "-" + htmlBody;
        //Call reportsLog(reportsLogAttributes);

        //console.log('reportsLogAttributes = ' + reportsLogAttributes);

        var reportsLogAttributes = {
          dateSent: new Date(),
          userId: users._id,
          userEmail: users.emails[0].address,
          htmlBody: htmlBody

      };

      if (isLocal == false)
      {
        console.log("inserting reprotslog record for " + users.emails[0].address);
        Meteor.call('reportsLog', reportsLogAttributes,
          function(error, id) {
            if (error) {
              //display error to user
              console.log(error.reason);
            }
          });
      }

        }//end of if statement: users.emailSubscription

      })


  return true;

//end weekly report 2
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
