var sendEmailOn = false;
var hostName = '';
var isLocal = false;
var hasOpps = false;
var users = Meteor.users.find({});

Meteor.methods({
   reportBroker: function(reportMode) {

   },
   printEnvVariables: function(){
       console.log("***************** ENV VARIABLES ****************");
       console.log("sendEmailOn = " + sendEmailOn);
       console.log("isLocal = " + isLocal);
       console.log("hostName = " + hostName);
       console.log('process.env.ROOT_URL = ' + process.env.ROOT_URL);
       console.log('process.env.NODE_ENV = ' + process.env.NODE_ENV);
       console.log("***************** ENV VARIABLES ****************");
   },
   initLocalEnv: function(){
       if (process.env.ROOT_URL == 'http://localhost:3000/') {
         console.log('isLocal is true');
       	sendEmailOn = true;
         isLocal = true;
       } else {
         isLocal = false;
       	sendEmailOn = process.env.SEND_EMAIL;
         console.log('weeklyUserReport: process.env.SEND_EMAIL = ' + process.env.SEND_EMAIL);
       }

   },
   getWritingQuote: function(){
       //get random quote
       var randomIndex = Math.floor(Math.random() * (WritingQuotes.find().count() - 0) + 1);
       var writingQuote = WritingQuotes.find({randomIndex: randomIndex});
       var txtWritingQuote = '';
       //var cssEmail = "<style> h4{margin:0 0 8}h5{margin:0 0 10px}.quoteSource{color:gray}.quoteText{text-align:left;font-size:18px;font-family:Ubuntu,Helvetica,Arial,sans-serif!important}" +
         // ".email-due-date{background-color: #0066dd;font-family:'Helvetica Neue',Arial,sans-serif;font-size:14px;line-height:18px;padding-left:7px;padding-right:7px;padding-top:4px;padding-bottom:4px;margin-left:8px;margin-right:3px;font-weight:bold;border-radius:3px;background:#0066dd;color:white;}.email-calendar-link{background-color:#eaeaea;font-family:'Helvetica Neue',Arial,sans-serif;font-size:14px;line-height:18px;padding-left:7px;padding-right:7px;padding-top:4px;padding-bottom:4px;margin-left:3px;margin-right:18px;border:1px solid #d1d1d1;font-weight:bold;border-radius:3px;background:#eaeaea;}.email-calendar-link a{text-decoration:none;color:#222222;}.email-masthead{color:#428bca;font-family:'Helvetica Neue',Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:28px;line-height:15px;}.email-writing-quote{color:#222222;font-family:'Helvetica Neue',Arial,sans-serif;font-size:16px;line-height:18px;text-align:left;padding:8px 15px 8px 15px;background-color:#EBE8E9;}.email-footer{padding:0px 15px 15px 15px;font-family:'Helvetica Neue',Arial,sans-serif;text-align:left;color:#999999;font-size:12px;line-height:16px;text-decoration:none;border-bottom:1px #e0e7f0 solid;}.email-opp-link{font-family:'Helvetica Neue',Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:18px;line-height:15px;}</style>";

       writingQuote.forEach(function (writingQuote) {

       	txtWritingQuote = 	"<div style='color:#222222;font-family:Helvetica Neue,Arial,sans-serif;font-size:16px;line-height:18px;text-align:left;padding:8px 15px 8px 15px;background-color:#EBE8E9;'>&ldquo;" + writingQuote.quotes + "&rdquo; <br><br><span class='quoteSource'>- " + writingQuote.quoteSource + "</span></div><br><br>";

       });
       return txtWritingQuote;
   },
   dailyUserReport: function() {
      console.log("Processing dailyUserReport for " + new Date());

      Meteor.call('initLocalEnv');
      Meteor.call('printEnvVariables');

      hostName = process.env.ROOT_URL; //this is for localhost and modulus testing

      //get random quote
      var txtWritingQuote = Meteor.call('getWritingQuote');

      var d = new Date();
      var d2 = new Date();
      d.setDate(d.getDate());
      d2.setDate(d.getDate()+1.5);

      //get list of all users
      //var users = Meteor.users.find({});

      users.forEach(function (users) {

				if (users.emailSubscription != false) {

        //create email
        var html = '';
        var htmlOpps = '';

        //for each user, get list of opportunities they are watching
        var opportunities = Opportunities.find({watchers: {userId: users._id}, deadline: {"$gte": new Date(), "$lte": d2}},
            {sort: ["deadline", "desc"]});
        //var opportunities = Opportunities.find();
        console.log('opportunities.count() = ' + opportunities.count());
        //var template = Assets.getText('email_templates/basic-email-template/basic.html');

        var txtUpcomingOpps = "<h2 style='font-family:Helvetica Neue,Arial,sans-serif;'>These are due today/tomorrow!</h2>";

        //if user has watched opportunities due in the next 1.5 days
        if (opportunities.count() > 0)
        {
          hasOpps = true;
          console.log("fetching DAILY OPP REPORT for user " + users.emails[0].address + " (" + users._id + ")");
          console.log("   ---- getOpps for " + users.emails[0].address + " (" + users._id + ") due between: " + d.toISOString() + " / " + d2.toISOString());

          //template = template.replace('{{oppCount}}', opportunities.count());

          opportunities.forEach(function (opp)
          {
              var linkTitle = "<a style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:18px;line-height:15px;margin-left:5px' href='"+ hostName + "opportunities/page/opportunity_page/" + opp._id+"'>" + opp.title + "</a>"

                //generate add to google link
               var addCalendarLink = SSR.render("calenderLink", {
                 deadlineBegin: moment(opp.deadline).format('YYYYMMDD'),
                 deadlineEnd: moment(opp.deadline).add('d', 1).format('YYYYMMDD'),
                 oppTitle: opp.title,
                 emmail: users.emails[0].address
               });

                htmlOpps = htmlOpps + '<h4>' + linkTitle + '</h4>' + addCalendarLink +
                   '<span style="font-family:Helvetica Neue,Arial,sans-serif;font-size:14px;line-height:18px;padding-left:7px;padding-right:7px;padding-top:4px;padding-bottom:4px;margin-left:1px;margin-right:3px;font-weight:bold;border-radius:3px;"> due in ' + moment(opp.deadline).fromNow(true) + ' (' + moment(opp.deadline).format('MM/DD/YYYY') + ') </span><br><br>';

            });

            var txtEmailFooter = SSR.render("emailFooter", {
              hostName: hostName
            });

           var htmlBody = '<div><a href="'+hostName+'" style="color:#428bca;font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:28px;line-height:28px;" target="_blank">Scriptocracy</a></div><br>' +
           txtWritingQuote + txtUpcomingOpps + htmlOpps + txtEmailFooter;

          //send the report for this user
          if (sendEmailOn == "true" || sendEmailOn == true)
          {
            if (hasOpps == true)
            {
              Email.send({
                        to: users.emails[0].address,
                    from: 'postmaster@scriptocracy.net',
                    subject: 'Final deadline alert for '+ moment(new Date()).format('MM-DD-YYYY'),
                    text: '',
              html: htmlBody
                    });
                    console.log("   ---- email sent for user " + users.emails[0].address + " (" + users._id + ")" + " had daily report");

            }
            //reset hasOpps flag
            hasOpps = false;

              var reportsLogAttributes = users._id + "-" + users.emails[0].address + "-" + htmlBody;

              var reportsLogAttributes = {
                  dateSent: new Date(),
                  userId: users._id,
                  userEmail: users.emails[0].address,
                  type: "daily opps",
                  htmlBody: htmlBody

              };

              Meteor.call('reportsLog', reportsLogAttributes,
                  function(error, id) {
                      if (error) {
                          //display error to user
                          console.log(error.reason);
                      }
                  });

          };

        }
					}//end of if statement: users.emailSubscription

      })

  return true;

   },
   weeklyActorReport: function() {
       console.log("Processing weeklyActorReport for " + new Date());
       Meteor.call('initLocalEnv');
       Meteor.call('printEnvVariables');
       hostName = process.env.ROOT_URL; //this is for localhost and modulus testing

       users.forEach(function (users) {
           if (users.emailSubscription != false && users.profile.hasCasting) {
               var html = '';
               var txtNewWeeklyActorHeader = "<h4 style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:22px;line-height:15px;margin-left:5px'>New Actors this past week</h4>";

               //get new actors this week
               //7 days ago
               var d = new Date();
               d.setDate(d.getDate()-7);
               //today
               var d2 = new Date();
               d2.setDate(d2.getDate());

               var ownerId = "";

       		//is this account an org or a individual?
       		var isOrg = users.profile.isOrg;
       		var accountEmail = users.emails[0].address;
       		//console.log('accountEmail: ' + accountEmail);

            var colActors;

       		if(isOrg != undefined){
       			if (isOrg == 'true' || isOrg == true){
       				ownerId = users._id;
       				//just return actors for this org
       				//console.log('is org, just return actors for this org ' + ownerId);
       				colActors = Actors.find({ownerId: ownerId});
       			}
       		} else {
       			//use accounts invitationHostID
       			if (accountEmail != ""){
       				//console.log('lookup invitation');
       				if (Invitations.findOne({email: accountEmail}) != undefined){
       					ownerId = Invitations.findOne({email: accountEmail}).invitationHost;
       					//console.log("getting actors for org and invidual: " + ownerId + ", " + users._id);
       					colActors = Actors.find({ownerId: { $in: [ownerId, users._id]}});
       				} else {
       					//invite doesn't exist.  Set ownerId = userId
       					//console.log('invitation not exist. set ownerId = userId: ' + users._id);
       					ownerId = users._id;
       					//just return actors for this user
       					colActors = Actors.find({ownerId: ownerId});
       				}
       			}
       		}

            //console.log('actors count: ' + colActors.count());
            var txtActorItem = "";
            var trueActorCount = 0;
            colActors.forEach(function (actors) {

                var dateCreated = actors.dateCreated;

                //console.log('dateCreated/d = ' + dateCreated + ' ' + d);

                if (dateCreated >= d){
                    trueActorCount++;
                    txtActorItem = txtActorItem + SSR.render("actorItem", {
                      hostName: hostName,
                      id: actors._id,
                      dateCreated: moment(actors.dateCreated).format('MM-DD-YYYY'),
                      FirstName: actors.FirstName,
                      LastName: actors.LastName,
                      profileImage: actors.profile.image,
                      Gender: actors.Gender,
                      Location: actors.Location,
                      Ethnicity: actors.EthnicRegion,
                      isSAG: actors.isSAGAFTRA,
                      isAEA: actors.isEquity,
                      AgeRangeMin: actors.AgeRangeMin,
                      AgeRangeMax: actors.AgeRangeMax
                    });
                }
            });
            //console.log('txtActorItem: ' + txtActorItem);
            var txtActorHeader = "<h4 style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:22px;line-height:15px;margin-left:5px'>Newest Actors for "+users.profile.name+"</h4>"

            var txtActorFooter = SSR.render("emailFooter", {
              hostName: hostName
            });

             var htmlBody = '<div><a href="'+hostName+'" style="color:#428bca;font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:28px;line-height:28px;" target="_blank">Scriptocracy</a></div><br>' +
             txtActorHeader + txtActorItem + "<hr style='margin-top: 10px; margin-bottom: 10px; border: 1; border-top: 1px solid #BEC3CA'>" + txtActorFooter;


            //send the report
          	if (sendEmailOn == "true" || sendEmailOn == true)
          	{
                //console.log('trueActorCount: ' + trueActorCount);
                if(trueActorCount > 0){

                    Email.send({
                          to: users.emails[0].address,
                      from: 'postmaster@scriptocracy.net',
                      subject: 'Your weekly actor report for '+ moment(new Date()).format('MM-DD-YYYY'),
                      text: '',
                      html: htmlBody
                      });
                      console.log("   ---- email sent for user " + users.emails[0].address + " (" + users._id + ")" + " had weekly actor report");

                      var reportsLogAttributes = users._id + "-" + users.emails[0].address + "-" + htmlBody;

                      var reportsLogAttributes = {
                          dateSent: new Date(),
                          userId: users._id,
                          userEmail: users.emails[0].address,
                          type: "weekly actors",
                          htmlBody: htmlBody

                      };

                      trueActorCount = 0;

                      Meteor.call('reportsLog', reportsLogAttributes,
                          function(error, id) {
                              if (error) {
                                  //display error to user
                                  console.log(error.reason);
                              }
                          });

                }

            };

           }//end of user emailSubscription
       })
       return true;
   },
   weeklyUserReport: function() {
      console.log("Processing weeklyUserReport for " + new Date());

      Meteor.call('initLocalEnv');
      Meteor.call('printEnvVariables');
      hostName = process.env.ROOT_URL; //this is for localhost and modulus testing

      //get random quote
      var txtWritingQuote = Meteor.call('getWritingQuote');

      //get list of all users
      //var users = Meteor.users.find({});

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
             var weeklyOppTitle = "<a style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:18px;line-height:15px;margin-left:5px' href='"+ hostName + "opportunities/page/opportunity_page/" + weekOpp._id+"'>" + weekOpp.title + "</a><br>";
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
          console.log("fetching WEEKLY OPP REPORT for user " + users.emails[0].address + " (" + users._id + ")");
          console.log("   ---- getOpps for " + users.emails[0].address + " (" + users._id + ") due between: " + d.toISOString() + " / " + d2.toISOString());


      		//template = template.replace('{{oppCount}}', opportunities.count());

      		opportunities.forEach(function (opp)
      		{
                console.log("weekly report look up knockout for opp: " + opp._id);

                //find all opportunities that user has "sent"
                /*var oppKnockouts = MyScripts.find({
                        'opportunities.oppID': opp._id,
                    },
                    {_id: 0, opportunities: {$elemMatch: {oppStatus: "Sent"}}}
                );
                */
                var oppKnockouts = MyScripts.find({'opportunities.oppID': opp._id, userId: users._id});

                console.log("oppKnockouts.count = " + oppKnockouts.count());

                oppKnockouts.forEach(function (knockout) {

                    console.log("scanning oppKnockouts for script " + knockout.title);


                    knockout.opportunities.forEach(function (ko) {
                        //console.log("weekly report:: comparing opp: " + opp._id + " against ko: " + ko.oppID);
                        if(ko.oppID == opp._id){
                            if (ko.oppStatus != 'Sent'){

                                //if oppid is not in the knockout list, include those opps in this report
                                //otherwise, don't
                                var linkTitle = "<a style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;" +
                                    "font-size:18px;line-height:15px;margin-left:5px' href='"+ hostName + "opportunities/page/opportunity_page/" +
                                    opp._id+"'>" + opp.title + "</a>" +  "<h4>&nbsp;&nbsp;&nbsp;&nbsp;Script: " + knockout.title + "<br>" +
                                    "&nbsp;&nbsp;&nbsp;&nbsp;Status: " + ko.oppStatus + "<br></h4>";

                                //generate add to google link
                                var addCalendarLink = '<span style="background-color:#eaeaea;font-family:Helvetica Neue,Arial,sans-serif;' +
                                    'font-size:14px;line-height:18px;padding-left:7px;padding-right:7px;padding-top:4px;padding-bottom:4px;' +
                                    'margin-left:15px;margin-right:1px;border:1px solid #d1d1d1;font-weight:bold;border-radius:3px;background:#eaeaea;">' +
                                    ' <a style="text-decoration: none;color:#222222;" href="http://www.google.com/calendar/event?action=TEMPLATE&amp;dates='+
                                    moment(opp.deadline).format('YYYYMMDD')+'%2F'+moment(opp.deadline).add('d', 1).format('YYYYMMDD') +
                                    '&amp;text='+opp.title+'&amp;location&amp;details=Created with Scriptocracy.net&amp;add='+
                                    users.emails[0].address+'&amp;" target="_blank">+ Calendar</a></span>';

                                htmlOpps = htmlOpps + '<h4>' + linkTitle + '</h4>' +
                                    addCalendarLink +
                                    '<span style="font-family:Helvetica Neue,Arial,sans-serif;font-size:14px;line-height:18px;padding-left:7px;' +
                                    'padding-right:7px;padding-top:4px;padding-bottom:4px;margin-left:1px;margin-right:3px;' +
                                    'font-weight:bold;border-radius:3px;"> due in ' +
                                    moment(opp.deadline).fromNow(true) + ' (' + moment(opp.deadline).format('MM/DD/YYYY') + ') </span><br><br>';


                            }
                        }

                    });

                });



	          });

      	}


      	//populate the email template with data
      	//template = template.replace('{{username}}', users.emails[0].address);
      	//template = template.replace('{{opportunities}}', htmlOpps);

        var txtDeadlineHeader = "<h4 style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:22px;line-height:15px;margin-left:5px'>Upcoming Deadlines</h4>"

        var txtEmailFooter = SSR.render("emailFooter", {
          hostName: hostName
        });

         var htmlBody = '<div><a href="'+hostName+'" style="color:#428bca;font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:28px;line-height:28px;" target="_blank">Scriptocracy</a></div><br>' +
         txtWritingQuote + htmlWeeklyOpps + txtDeadlineHeader + htmlOpps + txtEmailFooter;


        //send the report
      	if (sendEmailOn == "true" || sendEmailOn == true)
      	{
          if (hasOpps == true)
          {
              Email.send({
                    to: users.emails[0].address,
                from: 'postmaster@scriptocracy.net',
                subject: 'Your weekly report for '+ moment(new Date()).format('MM-DD-YYYY'),
                text: '',
          html: htmlBody
                });
                console.log("   ---- email sent for user " + users.emails[0].address + " (" + users._id + ")" + " had weekly report");

                //reset hasOpps flag
                hasOpps = false;

          }

            var reportsLogAttributes = users._id + "-" + users.emails[0].address + "-" + htmlBody;
            //Call reportsLog(reportsLogAttributes);

            //console.log('reportsLogAttributes = ' + reportsLogAttributes);

            var reportsLogAttributes = {
                dateSent: new Date(),
                userId: users._id,
                userEmail: users.emails[0].address,
                type: "weekly opps",
                htmlBody: htmlBody

            };

            Meteor.call('reportsLog', reportsLogAttributes,
                function(error, id) {
                    if (error) {
                        //display error to user
                        console.log(error.reason);
                    }
                });



        };

				}//end of if statement: users.emailSubscription

      })


	return true;
//end weekly report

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
