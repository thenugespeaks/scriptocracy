var sendEmailOn = false;
var hostName = '';
var isLocal = false;
var hasOpps = false;
var users = Meteor.users.find({});

import { SSR } from 'meteor/meteorhacks:ssr';

/*
pseudo code:

get list of users with notifications turned on
for each user in that list, run reports for them
*/

Meteor.methods({
   reportBroker: function(reportMode) {

   },
   getActorRecsForEmail: function(found, sender, ccRecipient){

     console.debug("inside getActorRecsForEmail");

     if(found.length > 0){

       hostName = process.env.ROOT_URL; //this is for localhost and modulus testing

       //is this account an org or a individual?
        console.log("sender: " + sender);
        console.log("ccRecipient: " + ccRecipient);
       var user = Meteor.users.findOne({"emails.0.address": sender});
       var isOrg = user.profile.isOrg;
       var strUnfound = "<h4 style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:22px;line-height:15px;margin-left:5px'>The following actors were not found in the database: </h4>";
       var isUnfound = false;
       console.log("user is org: " + isOrg);
       console.log("user.username: " + user.username);

       var txtActorItem = "";
       var txtActorHeader = "<h4 style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:22px;line-height:15px;margin-left:5px'>Actors matching your casting request:</h4>";
       var txtEmailFooter = SSR.render("emailFooter", {
         hostName: hostName
       });

       //var htmlBody = '';

       for (i=0; i < found.length; i++){
         var arrName = found[i].split(' ');
         if (arrName.length > 2){
           var firstName = arrName[0] + ' ' + arrName[1];
           var lastName = arrName[2];
         } else {
           var firstName = arrName[0];
           var lastName = arrName[1];
         }

         console.log('looking up actor ' + firstName + ' ' + lastName);
         //find actor in db
         var colActor = Actors.findOne({ FirstName: firstName, LastName: lastName });

         // if(isOrg != undefined){
         //   if (isOrg == 'true' || isOrg == true){
         //     ownerId = users._id;
         //     //just return actors for this org
         //     console.log('is org, just return actors for this org ' + ownerId);
         //     colActors = Actors.find({FirstName: firstName, LastName: lastName, ownerId: ownerId});
         //   }
         // } else {
         //   //use accounts invitationHostID
         //   if (accountEmail != ""){
         //     //console.log('lookup invitation');
         //     if (Invitations.findOne({email: accountEmail}) != undefined){
         //       ownerId = Invitations.findOne({email: accountEmail}).invitationHost;
         //       console.log("getting actors for org and invidual: " + ownerId + ", " + users._id);
         //       colActors = Actors.find({ownerId: { $in: [ownerId, users._id]}});
         //
         //       {FirstName: "Jeff", LastName: "Daniels", ownerId: { $in: ["ownerId", "RtYRjYYQmLjcgPj8q"]}}
         //     } else {
         //       //invite doesn't exist.  Set ownerId = userId
         //         console.log('invitation not exist. set ownerId = userId: ' + users._id);
         //       ownerId = users._id;
         //       //just return actors for this user
         //       colActors = Actors.find({ownerId: ownerId});
         //     }
         //   }
         // }
         if(colActor != undefined){
           console.log('actor found: ' + colActor.FirstName + ' ' + colActor.LastName);

           txtActorItem = txtActorItem + SSR.render("actorItem", {
             hostName: hostName,
             id: colActor._id,
             dateCreated: moment(colActor.dateCreated).format('MM-DD-YYYY'),
             FirstName: colActor.FirstName,
             LastName: colActor.LastName,
             profileImage: colActor.profile.image,
             Gender: colActor.Gender,
             Watches: colActor.watches,
             Location: colActor.Location,
             Ethnicity: colActor.EthnicRegion,
             isSAG: colActor.isSAGAFTRA,
             isAEA: colActor.isEquity,
             AgeRangeMin: colActor.AgeRangeMin,
             AgeRangeMax: colActor.AgeRangeMax
           });

           //console.log('build casting html: ' + htmlBody);
         } else {
           console.log('no actor found');
           isUnfound = true;
           //build list of not found actors
           strUnfound = strUnfound + SSR.render("actorItemUnFound", {
             hostName: hostName,
             FirstName: firstName,
             LastName: lastName,
           });

           //'<div style="padding: 5px; text-transform: uppercase">'+firstName+'&nbsp;'+lastName+'&nbsp;<a href="{{hostName}}actors/submit/'+firstName+'/'+lastName+'">Add +</a></div>';

         }

       } //end found actors loop

       var htmlBody = '<div><a href="'+hostName+'" style="color:#428bca;font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:28px;line-height:28px;" target="_blank">Scriptocracy</a></div><br>' +
       txtActorHeader + txtActorItem + "<hr style='margin-top: 10px; margin-bottom: 10px; border: 1; border-top: 1px solid #BEC3CA'><br>"

       if(isUnfound){
         htmlBody = htmlBody + strUnfound;
       }

       htmlBody = htmlBody + txtEmailFooter;

       console.log('sending casting suggestions email');

       console.log('sending casting html: ' + htmlBody);

       if (ccRecipient == undefined){
         ccRecipient = '';
       } else {
         ccRecipient = ccRecipient.replace(', casting@scriptocracy.net','');
         ccRecipient = ccRecipient.replace('casting@scriptocracy.net,','');
         ccRecipient = ccRecipient.replace('casting@scriptocracy.net','');
       }

       Email.send({
           to: sender,
           from: 'postmaster@scriptocracy.net',
           cc: ccRecipient,
           subject: 'We found these actors for you',
           text: '',
           html: htmlBody
           });

     } else {
       htmlBody = 'We couldn\'t find any actors that match you list.  Would you like to add them now?';
       Email.send({
           to: sender,
           from: 'postmaster@scriptocracy.net',
           subject: 'We couldn\'t find any actors for you',
           text: '',
           html: htmlBody + txtEmailFooter
           });
     }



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
    dailyWritingEmail: function(userIdFromAdmin, reportType) {
      console.log("Processing " + reportType + " dailyWritingEmail for " + new Date());
      Meteor.call('initLocalEnv');
      hostName = process.env.ROOT_URL; //this is for localhost and modulus testing

      //get random quote
      var txtWritingQuote = Meteor.call('getWritingQuote');
      var notifyUsers = null;
      var d = new Date();
      var d2 = new Date();
      d.setDate(d.getDate());
      if(reportType == "daily"){
          d2.setDate(d.getDate()+1.5);
      }


      //if user id is present, this is a manual push from the admin console
      if (userIdFromAdmin == null){
          console.log('report from Cron job');
          notifyUsers = Meteor.users.find({'profile.dailyWritingEmail': true});

      } else {
          console.log('manual push from admin');
          //get list of all users with this report option on
          notifyUsers = Meteor.users.find({_id: userIdFromAdmin, 'profile.dailyWritingEmail': true});
      }

      notifyUsers.forEach(function (users) {

        console.log('daily writing email notification for ' + users.username);

        //create email
        var html = '';
        var htmlWriting = '';

        //recently added story ideas (top 3)
        var recentStoryIdeas = Scrippets.find({tags: 'story-ideas'}, {sort: ["dateCreated", "desc"], limit: 3});

        if (recentStoryIdeas.count() > 0)
      	{
          hasRecentStoryIdeas = true;
          console.log("hasRecentStoryIdeas = " + hasRecentStoryIdeas);

          var htmlStoryIdeasHeader = "<h4 style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:22px;margin-left:5px'>Recent Story Ideas</h4>";
          var htmlRecentStoryIdeas = "";

          recentStoryIdeas.forEach(function (storyIdea) {

            console.log('adding this story idea to the email: ' + storyIdea.title);
            htmlRecentStoryIdeas = htmlRecentStoryIdeas + SSR.render("recentStoryIdea", {
                hostName: hostName,
              title: storyIdea.title,
              dateCreated: moment(storyIdea.dateCreated).format('MM-DD-YYYY'),
              scrippetText: storyIdea.scrippetText,
              scrippetId: storyIdea._id
            });

          })
        }

        //random story ideas

        //recent (3) scrippets (non story ideas)

        var txtEmailFooter = SSR.render("emailFooter", {
          hostName: hostName
        });

        var htmlBody = '<div><a href="'+hostName+'" style="color:#428bca;font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:28px;line-height:28px;" target="_blank">Scriptocracy</a></div><br>' +
        txtWritingQuote + htmlStoryIdeasHeader + htmlRecentStoryIdeas + txtEmailFooter;

        //send the report for this user
        if (sendEmailOn == "true" || sendEmailOn == true)
        {
            console.log("Email hasOpps: " + hasOpps);
          if (hasRecentStoryIdeas == true)
          {
              var strSubj = 'Daily writing email for '+ moment(new Date()).format('MM-DD-YYYY');

            Email.send({
                      to: users.emails[0].address,
                  from: 'postmaster@scriptocracy.net',
                  subject: strSubj,
                  text: '',
            html: htmlBody
                  });
                  console.log("   ---- email sent for user " + users.emails[0].address + " (" + users._id + ")" + " had " + reportType + " report");

          }
          //reset hasRecentStoryIdeas flag
          hasRecentStoryIdeas = false;

            var reportsLogAttributes = users._id + "-" + users.emails[0].address + "-" + htmlBody;

            var reportsLogAttributes = {
                dateSent: new Date(),
                userId: users._id,
                userEmail: users.emails[0].address,
                type: reportType,
                htmlBody: htmlBody

            };

            Meteor.call('reportsLog', reportsLogAttributes,
                function(error, id) {
                    if (error) {
                        //display error to user
                        console.log(error.reason);
                    }
                });
            }

      });

      return true;

    },
   oppsReport: function(userIdFromAdmin, reportType) {
      console.log("Processing " + reportType + " oppsReport for " + new Date());
      Meteor.call('initLocalEnv');
      hostName = process.env.ROOT_URL; //this is for localhost and modulus testing

      //get random quote
      var txtWritingQuote = Meteor.call('getWritingQuote');
      var notifyUsers = null;
      var d = new Date();
      var d2 = new Date();
      d.setDate(d.getDate());
      if(reportType == "daily opps"){
          d2.setDate(d.getDate()+1.5);
      } else if (reportType == "3 day opps") {
          d2.setDate(d.getDate()+3.5);
      }


      //if user id is present, this is a manual push from the admin console
      if (userIdFromAdmin == null){
          console.log('report from Cron job');
          notifyUsers = Meteor.users.find({'profile.dailyOppsReport': true});

      } else {
          console.log('manual push from admin');
          //get list of all users with this report option on
          notifyUsers = Meteor.users.find({_id: userIdFromAdmin, 'profile.dailyOppsReport': true});
      }


      console.log('number of '+reportType+' OppsReport users to notify: ' + notifyUsers.count());

      notifyUsers.forEach(function (users) {

        //create email
        var html = '';
        var htmlOpps = '';
        //var hasOpps = false;

        //for each user, get list of opportunities they are watching
        var opportunities = Opportunities.find({watchers: {userId: users._id}, deadline: {"$gte": new Date(), "$lte": d2}},
            {sort: ["deadline", "desc"]});

            console.log("opps report look up for userid: " + users._id + " ("+users.emails[0].address+")");

        var txtUpcomingOpps = "";
        if (reportType == 'daily opps'){
            var txtUpcomingOpps = "<h2 style='font-family:Helvetica Neue,Arial,sans-serif;'>"+users.profile.name+": These are due today/tomorrow!</h2>";
        } else if (reportType == '3 day opps'){
            var txtUpcomingOpps = "<h2 style='font-family:Helvetica Neue,Arial,sans-serif;'>"+users.profile.name+": These are due in the next three days!</h2>";
        }


        //if user has watched opportunities due in the next 1.5 days
        console.log('opportunities.count(): ' + opportunities.count());
        if (opportunities.count() > 0)
      	{
          hasOpps = true;
          console.log("hasOpps = " + hasOpps);
          var htmlOpps = "";

            //for each deadline...
      		opportunities.forEach(function (opp)
      		{
                console.log("report look up knockout for opp: " + opp._id + " userid: " + users._id);

                //find all upcoming deadlines where opps are assigned and not assigend to Script
                //if assigned, perform knockout by status (only show watching)
                //if unassigned, just show opp with watching status
                var oppKnockouts = MyScripts.find({'opportunities.oppID': opp._id, userId: users._id});
                console.log("oppKnockouts.count = " + oppKnockouts.count());

                if (oppKnockouts.count() > 0){
                    oppKnockouts.forEach(function (knockout) {

                        console.log("scanning oppKnockouts for script " + knockout.title);

                        knockout.opportunities.forEach(function (ko) {
                            //console.log("weekly report:: comparing opp: " + opp._id + " against ko: " + ko.oppID);
                            if(ko.oppID == opp._id){
                                if (ko.oppStatus == 'Watching'){
                                    console.log('adding this opp to the report: ' + opp.title);

                                    htmlOpps = htmlOpps + SSR.render("oppAssignedItem", {
                                        hostName: hostName,
                                          oppDeadline: moment(opp.deadline).format('MM-DD-YYYY'),
                                          fromNow: moment(opp.deadline).fromNow(true),
                                          scriptTitle: knockout.title,
                                          oppTitle: opp.title,
                                          oppStatus: ko.oppStatus,
                                          oppId: opp._id
                                    });

                                    //generate add to google link
                                    var addCalendarLink = SSR.render("calenderLink", {
                                      deadlineBegin: moment(opp.deadline).format('YYYYMMDD'),
                                      deadlineEnd: moment(opp.deadline).add('d', 1).format('YYYYMMDD'),
                                      oppTitle: opp.title,
                                      emmail: users.emails[0].address
                                    });

                                    htmlOpps = htmlOpps + addCalendarLink + "<br>";
                                    //console.log('htmlOpps = ' + htmlOpps);

                                }
                            }

                        });

                    });

                } else {

                    console.log('adding this opp to the report: ' + opp.title);
                    htmlOpps = htmlOpps + SSR.render("oppItem", {
                        hostName: hostName,
                      oppDeadline: moment(opp.deadline).format('MM-DD-YYYY'),
                      fromNow: moment(opp.deadline).fromNow(true),
                      oppTitle: opp.title,
                      oppId: opp._id
                    });

                    //generate add to google link
                    var addCalendarLink = SSR.render("calenderLink", {
                      deadlineBegin: moment(opp.deadline).format('YYYYMMDD'),
                      deadlineEnd: moment(opp.deadline).format('YYYYMMDD'),
                      oppTitle: opp.title,
                      emmail: users.emails[0].address
                    });

                    htmlOpps = htmlOpps + addCalendarLink + "<br>";
                    //console.log('htmlOpps = ' + htmlOpps);
                }

	          });
      	}

        console.log("Meteor.isServer = " + Meteor.isServer);

        var txtEmailFooter = SSR.render("emailFooter", {
          hostName: hostName
        });

       var htmlBody = '<div><a href="'+hostName+'" style="color:#428bca;font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:28px;line-height:28px;" target="_blank">Scriptocracy</a></div><br>' +
       txtWritingQuote + txtUpcomingOpps + htmlOpps + txtEmailFooter;

      //send the report for this user
      if (sendEmailOn == "true" || sendEmailOn == true)
      {
          console.log("Email hasOpps: " + hasOpps);
        if (hasOpps == true)
        {
            var strSubj = '';
            if (reportType == 'daily opps'){
                strSubj = 'Final deadline alert for '+ moment(new Date()).format('MM-DD-YYYY');
            } else if (reportType == '3 day opps'){
                strSubj = 'Three day deadline alert for '+ moment(new Date()).format('MM-DD-YYYY');
            }
          Email.send({
                    to: users.emails[0].address,
                from: 'postmaster@scriptocracy.net',
                subject: strSubj,
                text: '',
          html: htmlBody
                });
                console.log("   ---- email sent for user " + users.emails[0].address + " (" + users._id + ")" + " had " + reportType + " report");

        }
        //reset hasOpps flag
        hasOpps = false;

          var reportsLogAttributes = users._id + "-" + users.emails[0].address + "-" + htmlBody;

          var reportsLogAttributes = {
              dateSent: new Date(),
              userId: users._id,
              userEmail: users.emails[0].address,
              type: reportType,
              htmlBody: htmlBody

          };

          Meteor.call('reportsLog', reportsLogAttributes,
              function(error, id) {
                  if (error) {
                      //display error to user
                      console.log(error.reason);
                  }
              });
          }

      })

  return true;

   },
   weeklyActorReport: function(userIdFromAdmin) {
       console.log("Processing weeklyActorReport for " + new Date());
       Meteor.call('initLocalEnv');
       //Meteor.call('printEnvVariables');
       hostName = process.env.ROOT_URL; //this is for localhost and modulus testing
       var notifyUsers2 = null;

       //if user id is present, this is a manual push from the admin console
       if (userIdFromAdmin == null){
           console.log('report from Cron job');
           notifyUsers2 = Meteor.users.find({'profile.weeklyActorReport': true});

       } else {
           console.log('manual push from admin');
           //get list of all users with this report option on
           notifyUsers2 = Meteor.users.find({_id: userIdFromAdmin, 'profile.weeklyActorReport': true});
       }
       //get list of all users with this report option on
       //var notifyUsers2 = Meteor.users.find({'profile.weeklyActorReport': true});
       console.log('number of weeklyActorReport users to notify: ' + notifyUsers2.count());

       notifyUsers2.forEach(function (users) {
           if (users.profile.hasCasting) {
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
       				console.log('is org, just return actors for this org ' + ownerId);
       				colActors = Actors.find({ownerId: ownerId});
       			}
       		} else {
       			//use accounts invitationHostID
       			if (accountEmail != ""){
       				//console.log('lookup invitation');
       				if (Invitations.findOne({email: accountEmail}) != undefined){
       					ownerId = Invitations.findOne({email: accountEmail}).invitationHost;
       					console.log("getting actors for org and invidual: " + ownerId + ", " + users._id);
       					colActors = Actors.find({ownerId: { $in: [ownerId, users._id]}});
       				} else {
       					//invite doesn't exist.  Set ownerId = userId
       				    console.log('invitation not exist. set ownerId = userId: ' + users._id);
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
            var txtActorHeader = "<h4 style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:22px;line-height:15px;margin-left:5px'>Newest Actors for "+users.profile.name+"</h4>";
            var txtActorWatchHeader = "<h4 style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:22px;line-height:15px;margin-left:5px'>Most Watched Actors...</h4>";

            console.log("Meteor.isServer = " + Meteor.isServer);
            var txtActorFooter = SSR.render("emailFooter", {
              hostName: hostName
            });

            //get actors user is watching
            //var watchedActors = Actors.find({watchers: {userId: users._id}});
            var watchedActors = Actors.find({watchers: {userId: users._id}},{sort: {watches: -1}, limit: 4});

            var txtWatchedActors = '';

            if (watchedActors.count() > 0){

                watchedActors.forEach(function(actors){
                    txtWatchedActors = txtWatchedActors + SSR.render("actorItem", {
                      hostName: hostName,
                      id: actors._id,
                      dateCreated: moment(actors.dateCreated).format('MM-DD-YYYY'),
                      FirstName: actors.FirstName,
                      LastName: actors.LastName,
                      Watches: actors.watches,
                      profileImage: actors.profile.image,
                      Gender: actors.Gender,
                      Location: actors.Location,
                      Ethnicity: actors.EthnicRegion,
                      isSAG: actors.isSAGAFTRA,
                      isAEA: actors.isEquity,
                      AgeRangeMin: actors.AgeRangeMin,
                      AgeRangeMax: actors.AgeRangeMax
                    });
                });
            }

             var htmlBody = '<div><a href="'+hostName+'" style="color:#428bca;font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:28px;line-height:28px;" target="_blank">Scriptocracy</a></div><br>' +
             txtActorHeader + txtActorItem + "<hr style='margin-top: 10px; margin-bottom: 10px; border: 1; border-top: 1px solid #BEC3CA'>" + txtActorWatchHeader + txtWatchedActors + '<br>' + txtActorFooter;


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
   weeklyOppsReport: function(userIdFromAdmin) {
      console.log("Processing weeklyOppsReport for " + new Date());

      Meteor.call('initLocalEnv');
      hostName = process.env.ROOT_URL; //this is for localhost and modulus testing

      //get random quote
      var txtWritingQuote = Meteor.call('getWritingQuote');

      var notifyUsers3 = null;

      if (userIdFromAdmin == null){
          console.log('report from Cron job');
          notifyUsers3 = Meteor.users.find({'profile.weeklyOppsReport': true});

      } else {
          console.log('manual push from admin');
          //get list of all users with this report option on
          notifyUsers3 = Meteor.users.find({_id: userIdFromAdmin, 'profile.weeklyOppsReport': true});
      }

      //get list of all users with this report option on
      //var notifyUsers3 =// Meteor.users.find({'profile.weeklyOppsReport': true});
      console.log('number of weeklyOppsReport users to notify: ' + notifyUsers3.count());

      notifyUsers3.forEach(function (users) {

      	//create email
      	var html = '';
      	var htmlOpps = '';
        var htmlWeeklyOpp = '';
        var htmlWeeklyOpps = '';
        var htmlWeeklyOppsHeader = '';


//********* get past week's new opps ***********

        var d = new Date();
        d.setDate(d.getDate()-7);
        var d2 = new Date();
        d2.setDate(d2.getDate());

        var weeklyOpps = Opportunities.find({ $and: [{ submitted: {$gte: d}, deadline: {$gte: d2}},{ $or: [{userId: users._id}, {createdByAdmin: '1'}]}] });

        var txtNewWeeklyOppsHeader = "";

        if (weeklyOpps.count() > 0)
        {
            txtNewWeeklyOppsHeader = "<h4 style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:22px;margin-left:5px'>Weekly report for "+users.profile.name+" ("+users.emails[0].address+")</h4>";

            htmlWeeklyOppsHeader =  SSR.render("itemHeader", {
                headerText: "New Opportunities this past week"
            });

          weeklyOpps.forEach(function (weekOpp)
          {
             var weeklyOppTitle = "<a style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:18px;line-height:15px;margin-left:5px' href='"+ hostName + "opportunities/page/opportunity_page/" + weekOpp._id+"'>" + weekOpp.title + "</a><br>";
             var weeklyOppDateSubmitted =  "<span style='font-family:Helvetica Neue,Arial,sans-serif;font-size: 12px;color: grey;''>&nbsp;&nbsp;posted by "+ weekOpp.author + " "+moment(weekOpp.submitted).fromNow(true)+" ago</span><br><br>";
              htmlWeeklyOpp = htmlWeeklyOpp + weeklyOppTitle + weeklyOppDateSubmitted;
          });

        }
        //htmlWeeklyOpps = txtNewWeeklyOppsHeader + htmlWeeklyOpp;

// ********** END NEW WEEKLY OPPS ************

// ********** BEGIN UPCOMING DEADLINE ************

      	//for each user, get list of opportunities they are watching
      	//console.log("email " + users.emails[0].address);
        var d3 = new Date();
        d3.setDate(d3.getDate());

        var d4 = new Date();
        d4.setDate(d4.getDate()+90);

        console.log('opps between: ' + d3.toISOString() + ' - ' + d4.toISOString() + ' user: ' + users._id + '('+users.emails[0].address+')');
      	var opportunities = Opportunities.find(
            {
                watchers: {userId: users._id},
                $and: [
                    {deadline: {$gte: d3}},
                    {deadline: {$lte: d4}}
                    ]

            },
                {
                    sort: ["deadline", "desc"]
                });

        console.log('opportunities.count() = ' + opportunities.count());
        //if there are upcoming deadlines...
      	if (opportunities.count() > 0)
      	{
          hasOpps = true;
          var htmlOpps = "";
          //console.log("fetching WEEKLY OPP REPORT for user " + users.emails[0].address + " (" + users._id + ")");
          //console.log("   ---- getOpps for " + users.emails[0].address + " (" + users._id + ") due between: " + d.toISOString() + " / " + d2.toISOString());

            //for each deadline...
      		opportunities.forEach(function (opp)
      		{
                console.log("weekly report look up knockout for opp: " + opp._id + " userid: " + users._id);

                //find all upcoming deadlines where opps are assigned and not assigend to Script
                //if assigned, perform knockout by status (only show watching)
                //if unassigned, just show opp with watching status
                var oppKnockouts = MyScripts.find({'opportunities.oppID': opp._id, userId: users._id});
                console.log("oppKnockouts.count = " + oppKnockouts.count());

                if (oppKnockouts.count() > 0){
                    oppKnockouts.forEach(function (knockout) {

                        console.log("scanning oppKnockouts for script " + knockout.title);

                        knockout.opportunities.forEach(function (ko) {
                            //console.log("weekly report:: comparing opp: " + opp._id + " against ko: " + ko.oppID);
                            if(ko.oppID == opp._id){
                                if (ko.oppStatus == 'Watching'){
                                    console.log('adding this opp to the report: ' + opp.title);

                                    htmlOpps = htmlOpps + SSR.render("oppAssignedItem", {
                                        hostName: hostName,
                                          oppDeadline: moment(opp.deadline).format('MM-DD-YYYY'),
                                          fromNow: moment(opp.deadline).fromNow(true),
                                          scriptTitle: knockout.title,
                                          oppTitle: opp.title,
                                          oppStatus: ko.oppStatus,
                                          oppId: opp._id
                                    });

                                    //generate add to google link
                                    var addCalendarLink = SSR.render("calenderLink", {
                                      deadlineBegin: moment(opp.deadline).format('YYYYMMDD'),
                                      deadlineEnd: moment(opp.deadline).format('YYYYMMDD'),
                                      oppTitle: opp.title,
                                      emmail: users.emails[0].address
                                    });

                                    htmlOpps = htmlOpps + addCalendarLink + "<br>";
                                    //console.log('htmlOpps = ' + htmlOpps);

                                }
                            }

                        });

                    });

                } else {

                    console.log('adding this opp to the report: ' + opp.title);
                    htmlOpps = htmlOpps + SSR.render("oppItem", {
                        hostName: hostName,
                      oppDeadline: moment(opp.deadline).format('MM-DD-YYYY'),
                      fromNow: moment(opp.deadline).fromNow(true),
                      oppTitle: opp.title,
                      oppId: opp._id
                    });

                    //generate add to google link
                    var addCalendarLink = SSR.render("calenderLink", {
                      deadlineBegin: moment(opp.deadline).format('YYYYMMDD'),
                      deadlineEnd: moment(opp.deadline).format('YYYYMMDD'),
                      oppTitle: opp.title,
                      emmail: users.emails[0].address
                    });

                    htmlOpps = htmlOpps + addCalendarLink + "<br>";
                    //console.log('htmlOpps = ' + htmlOpps);
                }

	          });

      	}

        var txtOppsInQ = "";
        var txtOppsInQHeader = "";
        var htmlOppsQ = "";

        var oppsInQ = Opportunities.find({ userId: users._id, isDraft: true });

        if (oppsInQ.count() > 0){
            console.log('oppsInQ count = ' + oppsInQ.count());
            txtOppsInQHeader = SSR.render("itemHeader", {
                headerText: "Opportunities in Queue"
            });

            txtOppsInQ = '<div>';

            oppsInQ.forEach(function (opp) {
                htmlOppsQ = htmlOppsQ + SSR.render("oppsInQ", {
                    hostName: hostName,
                      dateCreated: moment(opp.submitted).format('MM-DD-YYYY'),
                      oppTitle: opp.title
                });

            });

            txtOppsInQ = txtOppsInQ + htmlOppsQ + '</div>';
        }

        //var txtDeadlineHeader = "<h4 style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:22px;line-height:15px;margin-left:5px'>Upcoming Deadlines</h4>"
        var txtDeadlineHeader = SSR.render("itemHeader", {
            headerText: "Upcoming Deadlines"
        });

        var txtEmailFooter = SSR.render("emailFooter", {
          hostName: hostName
        });

         var htmlBody = '<div><a href="'+hostName+'" style="color:#428bca;font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:28px;line-height:28px;" target="_blank">Scriptocracy</a></div><br>' +
         txtWritingQuote + txtNewWeeklyOppsHeader + txtOppsInQHeader + txtOppsInQ + htmlWeeklyOppsHeader + htmlWeeklyOpp + txtDeadlineHeader + htmlOpps + txtEmailFooter;

         //console.log('htmlBody: ' + htmlBody);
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
