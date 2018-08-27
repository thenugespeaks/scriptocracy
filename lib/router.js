
//var Busboy = require('busboy');

//loadFilePicker('Aa9kl5bRmRhu4n9uTysMsz');

Router.configure({
	layoutTemplate: 'layout',
	loadingTemplate: 'loading',
	waitOn: function() {
		return [Meteor.subscribe('notifications')]
	}
});

Router.configureBodyParsers = function() {
  Router.onBeforeAction(Iron.Router.bodyParser.urlencoded({
    extended: true,
    limit: '500mb'
  }));
};


var d = new Date();
d.setDate(d.getDate()-1);

//Router Controllers

MyScriptsListController = RouteController.extend({
  template: 'myscriptsList'
});


Router.map(function() {

	//home page
	this.route('home', { path: '/'});

   //Test route
 this.route('test', { path: '/test'});

  this.route('writingQuoteSubmit', {
    path: '/writing-quotes/submit',
    disableProgress: true
  });

// this.route('dashboard', {
//     path: '/',
//     waitOn: function() {
//       return [
//         Meteor.subscribe('opportunities', { $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}),
//         Meteor.subscribe('comments'),
//         Meteor.subscribe('myscripts'),
//         Meteor.subscribe('writingquotes'),
//         Meteor.subscribe('users'),
//         Meteor.subscribe('reportslog')
//       ];
//     }
//   });

	this.route('help', {
	    path: '/help',
	    waitOn: function() {
	      return [
	        Meteor.subscribe('comments'),
	        Meteor.subscribe('users'),
					Meteor.subscribe('userData')
	      ];
	    }
	  });


		this.route('usersettings', {
				path: '/usersettings',
				waitOn: function() {
					return [
					 Meteor.subscribe('users'),
					 Meteor.subscribe('userData')
				 ];
				}
			});

	this.route('emailsubscription', {
		path: 'usersettings/emailsubscription',
		waitOn: function() {
			return [
			 Meteor.subscribe('users'),
			 Meteor.subscribe('userData')
		 ];
		}
	});

	this.route('inviteUsers', {
		path: 'usersettings/inviteUsers',
		waitOn: function() {
			return [
			 Meteor.subscribe('users'),
			 Meteor.subscribe('userData'),
			 Meteor.subscribe('invitations')
		 ];
		}
	});

	this.route('userAdmin', {
		path: 'usersettings/userAdmin',
		waitOn: function() {
			return [
			 Meteor.subscribe('users'),
			 Meteor.subscribe('userData'),
			 Meteor.subscribe('invitations')
		 ];
		}
	});

	this.route('acceptInvitation', {
		path: 'usersettings/acceptInvitation/:_id?',
		waitOn: function() {
			console.log("ROUTE acceptInvitation/this._id = " + this.params._id);
			return [
			 Meteor.subscribe('users'),
			 Meteor.subscribe('userData'),
			 Meteor.subscribe('acceptiInvitations', this.params._id)
		 ];

		}
	});

	this.route('recover', {
		path: 'users/recover',
		waitOn: function() {
			return [
			 Meteor.subscribe('users'),
			 Meteor.subscribe('userData')
		 ];
		}
	});

	this.route('recoverChangePwd', {
		path: 'users/recoverChangePwd/:_id',
		waitOn: function() {
			console.log("ROUTE recoverChangePwd/this._id = " + this.params._id);
			return [
			 Meteor.subscribe('users'),
			 Meteor.subscribe('userData')
		 ];
		}
	});

	this.route('recoverConfirm', {
		path: 'users/recoverConfirm',
		waitOn: function() {
			return [
			 Meteor.subscribe('users'),
			 Meteor.subscribe('userData')
		 ];
		}
	});

	this.route('register', {
		path: 'users/register',
		waitOn: function() {
			return [
			 Meteor.subscribe('users'),
			 Meteor.subscribe('userData')
		 ];
		}
	});

	this.route('usersLogin', {
		path: 'users/login',
		waitOn: function() {
			return [
			 Meteor.subscribe('users'),
			 Meteor.subscribe('userData')
		 ];

		}
	});

});

//route for receiving http posts
Router.map(function () {

	// this.route('upload', {
	// 	path: '/upload/',
	// 	method: 'POST',
	// 	name: 'upload',
	// 	where: 'server',
	// 	action: function (req, res, next) {
	//
	// 		//filepicker save url test
	// 		//filepicker.setKey("Aa9kl5bRmRhu4n9uTysMsz");
	// 		//filepicker.storeUrl("http://cdn.appstorm.net/web.appstorm.net/web/files/2013/06/aologo.png", function(InkBlob){
	// 			//console.log('InkBlob.url = ' + InkBlob.url);
	// 		//});
	//
	// 		console.log('upload received ');
	// 		var files = []; // Store files in an array and then pass them to request.
	//
  //   var image = {}; // crate an image object
	//
	// 	if (req.method === 'POST') {
	// 		var busboy = new Busboy({ headers: req.headers });
  //       busboy.on("file", function (fieldname, file, filename, encoding, mimetype) {
  //           image.mimeType = mimetype;
  //           image.encoding = encoding;
	//
	// 					console.log("encoding" + encoding);
	// 					console.log("filename" + filename);
	//
  //           // buffer the read chunks
  //           var buffers = [];
	//
  //           file.on('data', function(data) {
	// 						//console.log("data " + data);
  //               buffers.push(data);
  //           });
  //           file.on('end', function() {
  //               // concat the chunks
  //               image.data = Buffer.concat(buffers);
  //               // push the image object to the file array
  //               files.push(image);
  //           });
  //       });
	//
  //       busboy.on("field", function(fieldname, value) {
  //           req.body[fieldname] = value;
	// 					console.log("fieldname " + fieldname);
	// 					console.log("value " + value);
	// 					console.log("req.body " + req.body);
  //       });
	//
  //       busboy.on("finish", function () {
  //           // Pass the file array together with the request
  //           req.files = files;
	// 					console.log("req.files " + req.files);
  //           next();
  //       });
  //       // Pass request to busboy
  //       req.pipe(busboy);
	//
	//
	// 		res.end('upload received');
	// 	}
	//
	//
	//
	//
	// 	}
	// });

  this.route('serverFile', {
    path: '/receive/',
    where: 'server',
    action: function () {

      //var filename = this.params.filename;
	//emails sent do doozer@scriptocracy.net will be routed from mailgun to here for processing.
      //this.response.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});




			this.response.writeHead(200, {'Content-Type':'multipart/form-data'});
			console.log('response content = ' + this.response["Content-Type"]);

			var request = this.request;
			console.log('request = ' + request.headers["Content-Type"]);

	   this.response.end('message received');
	//   console.log('http data received: ' + JSON.stringify(resp));

	var jsontext = null;

	if(process.env.ROOT_URL == 'http://localhost:3000/'){

		//jsontext = {"recipient":"admin@scriptocracy.net","sender":"thenugespeaks@gmail.com","subject":"Scrippet test with tags #scrippet #character #first-draft #writing-exercise","from":"Don Nguyen <thenugespeaks@gmail.com>","X-Mailgun-Incoming":"Yes","X-Envelope-From":"<thenugespeaks@gmail.com>","Received":["from mail-ua0-f173.google.com (mail-ua0-f173.google.com [209.85.217.173]) by mxa.mailgun.org with ESMTP id 57b9183a.7f418ba3df30-in2; Sun, 21 Aug 2016 02:55:54 -0000 (UTC)","by mail-ua0-f173.google.com with SMTP id 97so138653579uav.3        for <admin@scriptocracy.net>; Sat, 20 Aug 2016 19:55:53 -0700 (PDT)","by 10.103.65.8 with HTTP; Sat, 20 Aug 2016 19:55:12 -0700 (PDT)"],"Dkim-Signature":"v=1; a=rsa-sha256; c=relaxed/relaxed;        d=gmail.com; s=20120113;        h=mime-version:in-reply-to:references:from:date:message-id:subject:to;        bh=NcnjP7kx7jAOJrHVU2mMFQ24WgX0K2i5B3LlngQ5yBw=;"};

		//scrippet test
		// jsontext = {
		// 	"sender": "thenugespeaks@gmail.com",
		// 	"subject": "Scrippet test with tags #scrippet #private #character #first-draft #writing-exercise",
		// 	"body-html":"<a href='http://thenuge.com'>thenuge</a>"
		// };

		//jsontext = this.request.body;

		//casting test
		// jsontext = {
		// 	"sender": "thenugespeaks@gmail.com",
		// 	"recipient": "thenugespeaks@gmail.com, casting@scriptocracy.net",
		// 	"To": "casting@scriptocracy.net, Don Nguyen <don.nguyen@symphonytalent.com>, clarkjosephkent1938@gmail.com",
		// 	"Cc": "javadon@yahoo.com, casting@scriptocracy.net",
		// 	"subject": "Looking for actors",
		// 	"body-html":"Clea Alsip, Nandita Shenoy, Al Pacino"
		// };

		jsontext = {
  "recipient": "casting@scriptocracy.net",
  "sender": "thenugespeaks@gmail.com",
  "subject": "Re: Anyone have info",
  "from": "Don Nguyen <thenugespeaks@gmail.com>",
  "X-Mailgun-Incoming": "Yes",
  "X-Envelope-From": "<thenugespeaks@gmail.com>",
  "Received": [
    "from mail-qt0-f174.google.com (mail-qt0-f174.google.com [209.85.216.174]) by mxa.mailgun.org with ESMTP id 5b7f9d80.7f5e5e429f30-smtp-in-n02; Fri, 24 Aug 2018 05:54:08 -0000 (UTC)",
    "by mail-qt0-f174.google.com with SMTP id d4-v6so8952177qtn.13 for <casting@scriptocracy.net>; Thu, 23 Aug 2018 22:54:08 -0700 (PDT)",
    "from [192.168.1.8] (cpe-67-250-20-250.nyc.res.rr.com. [67.250.20.250]) by smtp.gmail.com with ESMTPSA id i24-v6sm4375870qtc.89.2018.08.23.22.54.07 (version=TLS1_2 cipher=ECDHE-RSA-AES128-GCM-SHA256 bits=128/128); Thu, 23 Aug 2018 22:54:07 -0700 (PDT)"
  ],
  "Dkim-Signature": "v=1; a=rsa-sha256; c=relaxed/relaxed; d=gmail.com; s=20161025; h=mime-version:subject:from:in-reply-to:date:cc :content-transfer-encoding:message-id:references:to; bh=kaJTjjB2/sO9I4cLZNsKRvaW1mPxp/f2g1m10nLu3M4=; b=Gl5kB/lprNYxlH5udvg21/t+niW4eP0WknXT4h4qtSmjmhX7ejXithjjmQfHceTxFl xgfEan8d9dsspiZB9txTquSmFzwacKsW6a+p9PQLzeyP5FBliF8Jsq7QwQDOnRLBq5Ki BqDU8TkCX/dq1zSumzF9EwgasfyIgryLtBHEpvNMSU6uhBQftESS7dBu+yXogXb1wvMy J3KPHWLcyEkjKNh9b98wne1QxPkcmxoO3BJ+ylgfviNJCfNr+o8CMLfOwDjePhSbdOF2 yy+zHmaji25zyTeQ3IaaW59PmnCTS5rMvPQO/Hu0/eCKjaKK0RD5xscb0Jn/gz5aoGpu EySA==",
  "X-Google-Dkim-Signature": "v=1; a=rsa-sha256; c=relaxed/relaxed; d=1e100.net; s=20161025; h=x-gm-message-state:mime-version:subject:from:in-reply-to:date:cc :content-transfer-encoding:message-id:references:to; bh=kaJTjjB2/sO9I4cLZNsKRvaW1mPxp/f2g1m10nLu3M4=; b=EJbBNQ8mFMsuchtKV1JrCOdKFjaYkS3l4Y5c63bRpqfawxrjFdd+NUry1V4cX5sUju xyfjUO2s20Aa39mPd2rz4V+EYv6ql4cVEi8vQEdE2ocunQOArI3ag2VRRWDfDkwi9Kup vZ0+4jeSSZmZketyQOQ2+syfC3HjQI1+sSh2OaGiItls5LEyTlXHVSZnPV6dGfRAHtx9 tOLtO/Ck5qwSmatwzJ7sNq1Kze2NvhQF6LFEO2R9VlSWPtOPEoo57OtGuyn4iSucHxUR vD9C4uYT/p3OZVxAN8Jg8vtfeQOTF6bRaMnp3GFPUzmxk2Kw+/pDtcMdKEcDfcIB+IV1 KR5A==",
  "X-Gm-Message-State": "APzg51DMXFj1o4ITRgksmjCHQ383npnCh0iPRQRkeSLe1h+P1PZMfaD4\t6/EfNJXsFIpUQ7fs5DverTA=",
  "X-Google-Smtp-Source": "ANB0VdY2JaAuurDO3o84CPsRm9WRxWijGNQH8BdmnVJ1rpeMbFFj9OMCvxclY9xsPJ0TkoBP2XlujQ==",
  "X-Received": "by 2002:ac8:1804:: with SMTP id q4-v6mr204545qtj.223.1535090048312; Thu, 23 Aug 2018 22:54:08 -0700 (PDT)",
  "Return-Path": "<thenugespeaks@gmail.com>",
  "Content-Type": "text/plain; charset=\"us-ascii\"",
  "Mime-Version": "1.0 (1.0)",
  "Subject": "Re: Anyone have info",
  "From": "Don Nguyen <thenugespeaks@gmail.com>",
  "X-Mailer": "iPad Mail (15B93)",
  "In-Reply-To": "<9E1B6489-6373-4C93-899A-0A2128A51D44@gmail.com>",
  "Date": "Fri, 24 Aug 2018 01:54:06 -0400",
  "Cc": "don.nguyen@symphonytalent.com, casting@scriptocracy.net, javadon@yahoo.com",
  "Content-Transfer-Encoding": "7bit",
  "Message-Id": "<2B2B7C1C-1756-4458-A3F3-B452FE9AB999@gmail.com>",
  "References": "<9E1B6489-6373-4C93-899A-0A2128A51D44@gmail.com>",
  "To": "Don Nguyen <thenugespeaks@gmail.com>",
  "message-headers": "[[\"X-Mailgun-Incoming\", \"Yes\"], [\"X-Envelope-From\", \"<thenugespeaks@gmail.com>\"], [\"Received\", \"from mail-qt0-f174.google.com (mail-qt0-f174.google.com [209.85.216.174]) by mxa.mailgun.org with ESMTP id 5b7f9d80.7f5e5e429f30-smtp-in-n02; Fri, 24 Aug 2018 05:54:08 -0000 (UTC)\"], [\"Received\", \"by mail-qt0-f174.google.com with SMTP id d4-v6so8952177qtn.13 for <casting@scriptocracy.net>; Thu, 23 Aug 2018 22:54:08 -0700 (PDT)\"], [\"Dkim-Signature\", \"v=1; a=rsa-sha256; c=relaxed/relaxed; d=gmail.com; s=20161025; h=mime-version:subject:from:in-reply-to:date:cc :content-transfer-encoding:message-id:references:to; bh=kaJTjjB2/sO9I4cLZNsKRvaW1mPxp/f2g1m10nLu3M4=; b=Gl5kB/lprNYxlH5udvg21/t+niW4eP0WknXT4h4qtSmjmhX7ejXithjjmQfHceTxFl xgfEan8d9dsspiZB9txTquSmFzwacKsW6a+p9PQLzeyP5FBliF8Jsq7QwQDOnRLBq5Ki BqDU8TkCX/dq1zSumzF9EwgasfyIgryLtBHEpvNMSU6uhBQftESS7dBu+yXogXb1wvMy J3KPHWLcyEkjKNh9b98wne1QxPkcmxoO3BJ+ylgfviNJCfNr+o8CMLfOwDjePhSbdOF2 yy+zHmaji25zyTeQ3IaaW59PmnCTS5rMvPQO/Hu0/eCKjaKK0RD5xscb0Jn/gz5aoGpu EySA==\"], [\"X-Google-Dkim-Signature\", \"v=1; a=rsa-sha256; c=relaxed/relaxed; d=1e100.net; s=20161025; h=x-gm-message-state:mime-version:subject:from:in-reply-to:date:cc :content-transfer-encoding:message-id:references:to; bh=kaJTjjB2/sO9I4cLZNsKRvaW1mPxp/f2g1m10nLu3M4=; b=EJbBNQ8mFMsuchtKV1JrCOdKFjaYkS3l4Y5c63bRpqfawxrjFdd+NUry1V4cX5sUju xyfjUO2s20Aa39mPd2rz4V+EYv6ql4cVEi8vQEdE2ocunQOArI3ag2VRRWDfDkwi9Kup vZ0+4jeSSZmZketyQOQ2+syfC3HjQI1+sSh2OaGiItls5LEyTlXHVSZnPV6dGfRAHtx9 tOLtO/Ck5qwSmatwzJ7sNq1Kze2NvhQF6LFEO2R9VlSWPtOPEoo57OtGuyn4iSucHxUR vD9C4uYT/p3OZVxAN8Jg8vtfeQOTF6bRaMnp3GFPUzmxk2Kw+/pDtcMdKEcDfcIB+IV1 KR5A==\"], [\"X-Gm-Message-State\", \"APzg51DMXFj1o4ITRgksmjCHQ383npnCh0iPRQRkeSLe1h+P1PZMfaD4\\t6/EfNJXsFIpUQ7fs5DverTA=\"], [\"X-Google-Smtp-Source\", \"ANB0VdY2JaAuurDO3o84CPsRm9WRxWijGNQH8BdmnVJ1rpeMbFFj9OMCvxclY9xsPJ0TkoBP2XlujQ==\"], [\"X-Received\", \"by 2002:ac8:1804:: with SMTP id q4-v6mr204545qtj.223.1535090048312; Thu, 23 Aug 2018 22:54:08 -0700 (PDT)\"], [\"Return-Path\", \"<thenugespeaks@gmail.com>\"], [\"Received\", \"from [192.168.1.8] (cpe-67-250-20-250.nyc.res.rr.com. [67.250.20.250]) by smtp.gmail.com with ESMTPSA id i24-v6sm4375870qtc.89.2018.08.23.22.54.07 (version=TLS1_2 cipher=ECDHE-RSA-AES128-GCM-SHA256 bits=128/128); Thu, 23 Aug 2018 22:54:07 -0700 (PDT)\"], [\"Content-Type\", \"text/plain; charset=\\\"us-ascii\\\"\"], [\"Mime-Version\", \"1.0 (1.0)\"], [\"Subject\", \"Re: Anyone have info\"], [\"From\", \"Don Nguyen <thenugespeaks@gmail.com>\"], [\"X-Mailer\", \"iPad Mail (15B93)\"], [\"In-Reply-To\", \"<9E1B6489-6373-4C93-899A-0A2128A51D44@gmail.com>\"], [\"Date\", \"Fri, 24 Aug 2018 01:54:06 -0400\"], [\"Cc\", \"don.nguyen@symphonytalent.com, casting@scriptocracy.net, javadon@yahoo.com\"], [\"Content-Transfer-Encoding\", \"7bit\"], [\"Message-Id\", \"<2B2B7C1C-1756-4458-A3F3-B452FE9AB999@gmail.com>\"], [\"References\", \"<9E1B6489-6373-4C93-899A-0A2128A51D44@gmail.com>\"], [\"To\", \"Don Nguyen <thenugespeaks@gmail.com>\"]]",
  "timestamp": "1535090049",
  "token": "11477ba8962eebd30e7dc2889756a6f172a9ec316dd3a88218",
  "signature": "a17e1ab35bef6a95dd3f6f2475c1f84cfc100f2426cb19fda9cd9d754e77cef3",
  "body-plain": "Anna Kendrick\r\nNandita Shenoy\r\nClea Alsip\r\nDina Comolli\r\n\r\n\r\nSent from Rebel Base\r\n\r\n> On Aug 24, 2018, at 1:46 AM, Don Nguyen <thenugespeaks@gmail.com> wrote:\r\n> \r\n> Michael bruan\r\n> nandita shenoy, clea alsip, dina Comolli \r\n> \r\n> Sent from Rebel Base",
  "stripped-html": "<p>Nandita Shenoy\r\nClea Alsip\r\nDina Comolli\r\n\r\n\r\nSent from Rebel Base</p>",
  "stripped-text": "Nandita Shenoy\r\nClea Alsip\r\nDina Comolli\r\n\r\n\r\nSent from Rebel Base",
  "stripped-signature": ""
}

		//opp test
		// jsontext = {
		// 	"sender": "thenugespeaks@gmail.com",
		// 	"subject": "Opp test with tags #deadline 10/18/2016 #recurring",
		// 	"body-html":"This is the opp body with a url in it that needs to be <a href='http://thenuge.com'>thenuge</a> extraced hopefully the system is smart enough to do that."
		// };

	} else {
		//production code
		jsontext = this.request.body;
	}
	   console.log('http data received...');
	   console.log('email sender = ' + jsontext.sender);
	   console.log('email recipient = ' + jsontext.recipient);
		 console.log('email to field = ' + jsontext.To);
		 console.log('email cc field = ' + jsontext.Cc);
		 console.log('email subject = ' + jsontext.subject);
		 console.log('jsontext = ' + JSON.stringify(jsontext));
		 //console.log('jsontext body-html = ' + jsontext['body-html']);
		 //console.log('jsontext body-plain = ' + jsontext['body-plain']);

		 var sender = jsontext.sender;
		 var recipient = jsontext.recipient;
		 var ccRecipient = jsontext.Cc;
		 var emailTo = jsontext.To;
		 var subject = jsontext.subject;
		 var emailBody = "";

		 if (jsontext['body-html'] != undefined){
			 emailBody = jsontext['body-html'];
		 } else {
			 emailBody = jsontext['body-plain'];
		 }

		 console.log('emailBody = ' + emailBody);

	   //console.log('email Message-Id = ' + jsontext['Message-Id]']);
	   //console.log('email body-html = ' + jsontext['body-html']);
	  //sample curl test command
	  //curl --data "lat=55&lon=24" http://localhost:3000/receive

	  //extract url from body if present
	  var thisUrl = '';
	  var searchText = emailBody,
	  urls = searchText.match(/\b(http|https)?(:\/\/)?(\S*)\.(\w{2,4})\b/ig);

	  //console.log('searchText =' + searchText);
	 if(urls != null){
		 if (urls.length > 0){
			 //console.log('scrippet url = ' + urls[0]);
			 thisUrl = urls[0];
			 thisUrl = thisUrl.replace('href="', '');
			 thisUrl = thisUrl.replace("href='", "");
		 }
	 }

	  if ( recipient == "scrippets@scriptocracy.net"){
		  //parse for scrippet
		  console.log("scrippet!!");
		  //parse subject line for due date
		  var tagCategories = null;
		  var arrSplit = jsontext.subject.split('#');
		  var subject = arrSplit[0];
		  //var sender = jsontext.sender;

		  //prep tags
		  arrSplit.splice(0, 1); //removes subject
		  arrSplit.splice(0, 1); //removes scrippet tag

		  if(arrSplit.length > 0){
			  tagCategories = arrSplit;
		  } else tagCategories = [];

		  //look up user id by sender email address
  		 var userObj = Meteor.users.findOne({'emails.0.address': sender});
  		 var userID = userObj._id;
  		 var userName = userObj.profile.name;
		var isPrivate = false;

		if (jsontext.subject.includes('#private')){
			isPrivate = true;
		} else {
			isPrivate = false;
		}

		 var scrippet = {
			 title: subject,
 			 url: thisUrl,
 			 isPrivate: isPrivate,
			 dateCreated: new Date(),
			 tags: tagCategories,
			 ownerId: userID,
			 scrippetText: jsontext['body-html'],
 			 upvotes: [{userId: userID}],
 			 downvotes: []
 		 }

 		 var scrippetId = Scrippets.insert(scrippet);
 		 console.log('scrippet inserted ' + scrippetId);

 		 //now email submitter
 		 var hostName = process.env.ROOT_URL;
 		 var htmlBody = SSR.render("createdScrippet", {
 			   hostName: hostName,
 			   title: scrippet.title,
			   scrippetId: scrippetId,
 			   scrippetText: scrippet.scrippetText,
			   dateCreated: scrippet.dateCreated
 		 });
 		 var txtEmailFooter = SSR.render("emailFooter", {
 		   hostName: hostName
 		 });

 		 Email.send({
 			   to: sender,
 			   from: 'postmaster@scriptocracy.net',
 			   subject: 'Your scrippet was successfully created',
 			   text: '',
 			   html: htmlBody + txtEmailFooter
 			   });

	  }
		//this is an email looking for casting recs.
		else if (recipient.includes("casting@scriptocracy.net") || ccRecipient.includes("casting@scriptocracy.net") || emailTo.includes("casting@scriptocracy.net")) {

			console.log('this is a casting email');

			//var sender = jsontext.sender;

			var str = emailBody;
			var re = /[A-Z]([a-z]+|\.)(?:\s+[A-Z]([a-z]+|\.))*(?:\s+[a-z][a-z\-]+){0,2}\s+[A-Z]([a-z]+|\.)/g;
			var found = str.match(re);

			console.log('found names: ' + found);


			 if(found.length > 0){
				 //Actors = new Meteor.Collection('actors');
				 Meteor.call('getActorRecsForEmail', found, sender, emailTo, ccRecipient);
			 } else {
				 	//names not found.  Check if this is a general request for recs
					var arrEthnicities = ['East Asian','Chinese','Korean','South Korean','North Korean','Japanese','South Asian','SouthEast Asian','Pacific Islander','Cambodian','Filipino','Hapa','Hawaiian','Vietnamese','African American','African Descent','Caucasian','Hispanic','Latino','Native American','Middle Eastern','Ethnically Ambiguous','Mixed Race'];
					var qEthnicities, qGender = '';

					for(i=0;i> arrEthnicities.length;i++){
						if (str.toUpperCase().includes(arrEthnicities[i].toString().toUpperCase)){
							if(i == 0){
								qEthnicities = qEthnicities + arrEthnicities[i];
							} else {
								qEthnicities = qEthnicities + ',' + arrEthnicities[i];
							}
						}
					} //end for loop

					//find match for gender
					var arrGender = ['MALE','FEMALE','TRANSGENDER'];
					for(ii=0; ii > arrGender.length; ii++){
						if (str.toUpperCase().includes(arrGender[ii].toString().toUpperCase)){
							if(ii == 0){
								qGender = qGender + arrGender[ii];
							} else {
								qGender = qGender + ',' + arrGender[ii];
							}
						}
					} //end for loop

					console.log('qEthnicities = ' + qEthnicities);
					console.log('qGender = ' + qGender);

			 }

		}
		else if (recipient == "opps@scriptocracy.net") {
		  //this is an opp
		  //parse subject line for due date
		  var arrSplit = jsontext.subject.split('#');
		  var subject = arrSplit[0];
		  var arrDeadline;
		  var deadline = null;
		  var strEmailDeadline;
		  var isOpenEnded = false;
		  var isRecurring = false;
		  //var sender = jsontext.sender;

		  arrSplit.forEach( function(item){
  		  //console.log('item = ' + item)
		  //parse hashtags
		  //#deadline mm/dd/yyyy #recurring
		  //#openended
  		  if (item.includes('deadline')){
  		    arrDeadline = item.split(' ');
  		    deadline = new Date(arrDeadline[1]);
  			strEmailDeadline = deadline;
  			} else if (item.includes('openended')){
  			    isOpenEnded = true;
  				strEmailDeadline = 'Open Ended';
  			} else if (item.includes('recurring')){
  			    isRecurring = true;
  			}
  			 else {
  				//set subject without deadline hashtag
  				subject = item;
  			}

  		});

		//look up user id by sender email address
		 var userObj = Meteor.users.findOne({'emails.0.address': jsontext.sender});
		 var userID = userObj._id;
		 var userName = userObj.profile.name;


		 if (deadline == null){
			 deadline = new Date();
			  deadline.setDate(deadline.getDate()+30);
		 }

	 	var opportunity = {
			 url: thisUrl,
			 title: subject,
			 message: jsontext['body-html'],
			 deadline: deadline,
			 startdate: new Date(),
			 createdByAdmin: '0',
			 userId: userID,
			 author: userName,
			 isRecurring: isRecurring,
			 isOpenEnded: isOpenEnded,
			 isDraft: true,
			 upvoters: [],
			 votes: 0,
			 watchers: [{userId: userID}],
			 watches: 1,
			 submitted: new Date(),
			 commentsCount: 0,
			 category: ''
		 }

		 var oppId = Opportunities.insert(opportunity);
		 console.log('opp inserted ' + oppId);

		 //now email submitter
		 var hostName = process.env.ROOT_URL;
		 var htmlBody = SSR.render("createdOpp", {
			   hostName: hostName,
			   oppDeadline: strEmailDeadline,
			   oppTitle: subject,
			   oppId: oppId
		 });
		 var txtEmailFooter = SSR.render("emailFooter", {
		   hostName: hostName
		 });

		 Email.send({
			   to: sender,
			   from: 'postmaster@scriptocracy.net',
			   subject: 'Your opoprtunity was successfully created',
			   text: '',
			   html: htmlBody + txtEmailFooter
			   });

	}//end of opp conditional
	else {
		//do nothing/placeholder
	}

		} //end of route action
  }); //end of route server file

}); //end of router.map


/*
var requireLogin = function() {
	console.log('inside requireLogin');
	if (! Meteor.user()) {
		if (Meteor.loggingIn()){
			this.render(this.loadingTemplate);
			console.log('logging in');
			//this.render('register');

		}
		else {
			console.log('not logging in');
			this.render('accessDenied');
			this.stop();
		}

	}
}


Router.onBeforeAction(function() {
	console.log('Router.onBeforeAction');
	if (! Meteor.user()) {
		requireLogin;

	} else {

		this.next();
	}
});


Router.onBeforeAction(requireLogin,
		{
			only: 'postSubmit'
		}

	);
Router.onBeforeAction(requireLogin, {only: 'opportunitySubmit'});
Router.onBeforeAction(requireLogin, {only: 'myScriptSubmit'});
Router.onBeforeAction(requireLogin, {only: 'writingQuoteSubmit'});
Router.onBeforeAction(function() { clearErrors()});
*/

function getBlacklist(userID) {

	var arrBlacklist = new Array();
	var i = 0;

	var myObj = Meteor.users.findOne({_id : userID},{'oppBlacklist.oppID': 1,'_id':0});

	myObj.forEach(function (opp) {

		arrBlacklist[i] = opp.oppID;
		i++;

	});

	console.log("arrBlacklist = "+arrBlacklist.toString());

	return  arrBlacklist;
};
