Router.configure({
	layoutTemplate: 'layout',
	loadingTemplate: 'loading',
	waitOn: function() {
		return [Meteor.subscribe('notifications')]
	}
});



var d = new Date();
d.setDate(d.getDate()-1);

//Router Controllers
/*
OpportunitiesListController = RouteController.extend({
  template: 'opportunitiesList',
  increment: 25,
  sort: {deadline: -1},
  limit: function() {
    return parseInt(this.params.opportunitiesLimit) || this.increment;
  },
  findOptions: function() {
    return {sort: this.sort, limit: this.limit()};
  },
  waitOn: function() {
    return [
      Meteor.subscribe('opportunities', this.findOptions()),
      Meteor.subscribe('myscripts'),
      Meteor.subscribe('tags')
      ];
  },
  opportunities: function() {
    //return Opportunities.find({}, this.findOptions());
    console.log("GETTING OPPORTUNITIES!!!" + Meteor.userId());
    //return Opportunities.find({ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]});





		return Opportunities.find({ $and: [{ deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]}, {sort: ["deadline", "desc"]});
		//return Opportunities.find({ $and: [{ deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]}, {sort: ["deadline", "desc"]});
  },
  data: function() {
    var hasMore = this.opportunities().fetch().length === this.limit();
    return {
      opportunities: this.opportunities(),
      nextPath: hasMore ? this.nextPath() : null
    };
  }
});

PlayOpportunitiesListController = RouteController.extend({
  template: 'opportunitiesList',
  increment: 25,
  sort: {deadline: -1},
  limit: function() {
    return parseInt(this.params.opportunitiesLimit) || this.increment;
  },
  findOptions: function() {
    return {sort: this.sort, limit: this.limit()};
  },
  waitOn: function() {
    return [
      Meteor.subscribe('opportunities', this.findOptions()),
      Meteor. ('myscripts'),
      Meteor.subscribe('tags')
      ];
  },
  opportunities: function() {
    return Opportunities.find({ $and: [{category: "Playwriting", deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]}, {sort: ["deadline", "desc"]});
  },
  data: function() {
    var hasMore = this.opportunities().fetch().length === this.limit();
    return {
      opportunities: this.opportunities(),
      nextPath: hasMore ? this.nextPath() : null
    };
  }
});

TVOpportunitiesListController = RouteController.extend({
  template: 'opportunitiesList',
  increment: 25,
  sort: {deadline: -1},
  limit: function() {
    return parseInt(this.params.opportunitiesLimit) || this.increment;
  },
  findOptions: function() {
    return {sort: this.sort, limit: this.limit()};
  },
  waitOn: function() {
    return [
      Meteor.subscribe('opportunities', this.findOptions()),
      Meteor.subscribe('myscripts'),
      Meteor.subscribe('tags')
      ];
  },
  opportunities: function() {
    return Opportunities.find({ $and: [{category: "Television", deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]}, {sort: ["deadline", "desc"]});
  },
  data: function() {
    var hasMore = this.opportunities().fetch().length === this.limit();
    return {
      opportunities: this.opportunities(),
      nextPath: hasMore ? this.nextPath() : null
    };
  }
});

ScreenOpportunitiesListController = RouteController.extend({
  template: 'opportunitiesList',
  increment: 25,
  sort: {deadline: -1},
  limit: function() {
    return parseInt(this.params.opportunitiesLimit) || this.increment;
  },
  findOptions: function() {
    return {sort: this.sort, limit: this.limit()};
  },
  waitOn: function() {
    return [
      Meteor.subscribe('opportunities', this.findOptions()),
      Meteor.subscribe('myscripts'),
      Meteor.subscribe('tags')
      ];
  },
  opportunities: function() {
    return Opportunities.find({ $and: [{category: "Screenwriting", deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]}, {sort: ["deadline", "desc"]});
  },
  data: function() {
    var hasMore = this.opportunities().fetch().length === this.limit();
    return {
      opportunities: this.opportunities(),
      nextPath: hasMore ? this.nextPath() : null
    };
  }
});



SearchBarOpportunitiesListController = RouteController.extend({
  template: 'opportunitiesList',
  increment: 25,
  limit: function() {
    return parseInt(this.params.opportunitiesLimit) || this.increment;
  },
  findOptions: function() {
    return {sort: this.sort, limit: this.limit()};
  },
  waitOn: function() {
    return [
      Meteor.subscribe('opportunities'),
      Meteor.subscribe('myscripts'),
      Meteor.subscribe('tags')
      ];
  },
  opportunities: function() {
    console.log("searchBarOpportunities opportunities");

    console.log("this.params._id = " + this.params._id);
    var strSearch = this.params._id;


    if (strSearch.substring(0, 9) == "Location:"){
      var strLocation = strSearch.replace("Location: ", "");
      console.log("this is a location search: " + strLocation + " deadline >= " + d);
      //return Opportunities.find({location: strLocation});

      return Opportunities.find({ $and: [{location: strLocation, deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]});
    }
    else if (strSearch.substring(0, 5) == "Tags:"){
      var strTags = strSearch.replace("Tags: ", "");
      console.log("this is a Tag search: " + strTags);
      return Opportunities.find({ $and: [{tags: strTags, deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]});
      //return Opportunities.find({tags: strTags});
      //return Opportunities.find({ $and: [{tags: strTags, deadline: {$gte: new Date()}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]});
    }
    else{

      return Opportunities.find({title: this.params._id}, this.findOptions());

    }
  },
  data: function() {
    var hasMore = this.opportunities().fetch().length === this.limit();
    return {
      opportunities: this.opportunities(),
      nextPath: hasMore ? this.nextPath() : null
    };
  }
});

NewOpportunitiesListController = OpportunitiesListController.extend({
  sort: {submitted: -1, _id: -1},
  nextPath: function() {
    return Router.routes.newOpportunities.path({oppLimit: this.limit() + this.increment})
  }
});
BestOpportunitiesListController = OpportunitiesListController.extend({
  sort: {votes: -1, submitted: -1, _id: -1},
  nextPath: function() {
    return Router.routes.bestOpportunities.path({oppLimit: this.limit() + this.increment})
  }
});
*/

//MyScriptsListController Controllers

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
  this.route('serverFile', {
    path: '/receive/',
    where: 'server',

    action: function () {
      //var filename = this.params.filename;
	//emails sent do doozer@scriptocracy.net will be routed from mailgun to here for processing.
      this.response.writeHead(200, {'Content-Type':
                                    'application/json; charset=utf-8'});
	   this.response.end('message received');
	//   console.log('http data received: ' + JSON.stringify(resp));

	  var jsontext = {"recipient":"admin@scriptocracy.net","sender":"thenugespeaks@gmail.com","subject":"Test Watcher #openended","from":"Don Nguyen <thenugespeaks@gmail.com>","X-Mailgun-Incoming":"Yes","X-Envelope-From":"<thenugespeaks@gmail.com>","Received":["from mail-ua0-f173.google.com (mail-ua0-f173.google.com [209.85.217.173]) by mxa.mailgun.org with ESMTP id 57b9183a.7f418ba3df30-in2; Sun, 21 Aug 2016 02:55:54 -0000 (UTC)","by mail-ua0-f173.google.com with SMTP id 97so138653579uav.3        for <admin@scriptocracy.net>; Sat, 20 Aug 2016 19:55:53 -0700 (PDT)","by 10.103.65.8 with HTTP; Sat, 20 Aug 2016 19:55:12 -0700 (PDT)"],"Dkim-Signature":"v=1; a=rsa-sha256; c=relaxed/relaxed;        d=gmail.com; s=20120113;        h=mime-version:in-reply-to:references:from:date:message-id:subject:to;        bh=NcnjP7kx7jAOJrHVU2mMFQ24WgX0K2i5B3LlngQ5yBw=;        b=sfZXdM5AA22ocWPPn5QLQ0hqnJPGTl1ExagjHpzagjDl7Gc/rVATZELa4sRVXjGPoNQ8vuAscwLzf7XXj23sKOliovmQevCT8wB7l7dYHITIbpPVjUOkM0i7EX2mO1zYMVlxpd         KlJ1eScB60ezSU8rhfZHwNVTqgvjUA2R0/yJoYPO8vNZLa9G1/rdYIs6gPPeounuA3FA         L5W9VwpnJf4ptIJBymL7VZI/yhrPgH0rYeFyswpwG9VS71dAVeV7+Hpw9BV8QJbtibkk         ANN5Ff2VoMCfr73qAkGt63r256NcVymST2ar/xNn7l0jA26IgnSxRkhCKuurUgZHKw/G         ZHrQ==","X-Google-Dkim-Signature":"v=1; a=rsa-sha256; c=relaxed/relaxed;        d=1e100.net; s=20130820;        h=x-gm-message-state:mime-version:in-reply-to:references:from:date         :message-id:subject:to;        bh=NcnjP7kx7jAOJrHVU2mMFQ24WgX0K2i5B3LlngQ5yBw=;        b=Y8HMga74r2K5rnoCq8gx3XQeWkPd4JyzPDAC8ps+Q4oYCgIGu7nD3kS0YYHdhSciYs         0Uuw5Ms4YVt+gP6tCW/GfjhAgHADohLSd5p3TI6wOaehTAJVFdxwOGuVt/yAjRpuSpE1         GJpebcJuKTiyGFeK7BBkyD1gIYZzwxWuurn4Jj8e7Rz/5OoBTXVVQWETjQ6k4y4MzSDy         EoOAhQRI6VcQOwWrkQnnbYkA2NVWYTitNVlEA3DS9jHEMtQ6fKsm0md9XMDeaJFCdzyW         Dd5e69yTwPR6UDWUMMrXCE+eNsxauPrSd/WgGemhK9+CeOsOf9Q5vBZXtlALqlko58UC       NL3A==","X-Gm-Message-State":"AEkoouutaL+I0GlyxWRquYvvGCuHcoXmfncKRBx+SVjSpVQX/tCAvztfJOLFuSzYo8vYsTQVg96WG2Y67HBtmw==","X-Received":"by 10.31.94.73 with SMTP id s70mr7929382vkb.78.1471748152965; Sat, 20 Aug 2016 19:55:52 -0700 (PDT)","Mime-Version":"1.0","In-Reply-To":"<CADAruJqqhbmyM7AQeb03tnXSoEgS1iF+PR4UfgoYNaoqY99EbA@mail.gmail.com>","References":"<CADAruJqqhbmyM7AQeb03tnXSoEgS1iF+PR4UfgoYNaoqY99EbA@mail.gmail.com>","From":"Don Nguyen <thenugespeaks@gmail.com>","Date":"Sat, 20 Aug 2016 22:55:12 -0400","Message-Id":"<CAPpVSJhmowMGvf89gKv+ZDyOPG3BKt7QryYX52o8AOg7j8ccxA@mail.gmail.com>","Subject":"Fwd: Apply to the Ingram New Works Lab!","To":"\"admin@scriptocracy.net\" <admin@scriptocracy.net>","Content-Type":"multipart/alternative; boundary=\"001a114e5d36db3fea053a8c1101\"","message-headers":"[[\"X-Mailgun-Incoming\", \"Yes\"], [\"X-Envelope-From\", \"<thenugespeaks@gmail.com>\"], [\"Received\", \"from mail-ua0-f173.google.com (mail-ua0-f173.google.com [209.85.217.173]) by mxa.mailgun.org with ESMTP id 57b9183a.7f418ba3df30-in2; Sun, 21 Aug 2016 02:55:54 -0000 (UTC)\"], [\"Received\", \"by mail-ua0-f173.google.com with SMTP id 97so138653579uav.3 for <admin@scriptocracy.net>; Sat, 20 Aug 2016 19:55:53 -0700 (PDT)\"], [\"Dkim-Signature\", \"v=1; a=rsa-sha256; c=relaxed/relaxed;  d=gmail.com; s=20120113;        h=mime-version:in-reply-to:references:from:date:message-id:subject:to;        bh=NcnjP7kx7jAOJrHVU2mMFQ24WgX0K2i5B3LlngQ5yBw=;        b=sfZXdM5AA22ocWPPn5QLQ0hqnJPGTl1ExagjHpzagjDl7Gc/rVATZELa4sRVXjGPoN     Q8vuAscwLzf7XXj23sKOliovmQevCT8wB7l7dYHITIbpPVjUOkM0i7EX2mO1zYMVlxpd         KlJ1eScB60ezSU8rhfZHwNVTqgvjUA2R0/yJoYPO8vNZLa9G1/rdYIs6gPPeounuA3FA         L5W9VwpnJf4ptIJBymL7VZI/yhrPgH0rYeFyswpwG9VS71dAVeV7+Hpw9BV8QJbtibkk         ANN5Ff2VoMCfr73qAkGt63r256NcVymST2ar/xNn7l0jA26IgnSxRkhCKuurUgZHKw/G         ZHrQ==\"], [\"X-Google-Dkim-Signature\", \"v=1; a=rsa-sha256; c=relaxed/relaxed;        d=1e100.net; s=20130820;        h=x-gm-message-state:mime-version:in-reply-to:references:from:date         :message-id:subject:to;        bh=NcnjP7kx7jAOJrHVU2mMFQ24WgX0K2i5B3LlngQ5yBw=;        b=Y8HMga74r2K5rnoCq8gx3XQeWkPd4JyzPDAC8ps+Q4oYCgIGu7nD3kS0YYHdhSciYs         0Uuw5Ms4YVt+gP6tCW/GfjhAgHADohLSd5p3TI6wOaehTAJVFdxwOGuVt/yAjRpuSpE1         GJpebcJuKTiyGFeK7BBkyD1gIYZzwxWuurn4Jj8e7Rz/5OoBTXVVQWETjQ6k4y4MzSDy         EoOAhQRI6VcQOwWrkQnnbYkA2NVWYTitNVlEA3DS9jHEMtQ6fKsm0md9XMDeaJFCdzyW         Dd5e69yTwPR6UDWUMMrXCE+eNsxauPrSd/WgGemhK9+CeOsOf9Q5vBZXtlALqlko58UC         NL3A==\"], [\"X-Gm-Message-State\", \"AEkoouutaL+I0GlyxWRquYvvGCuHcoXmfncKRBx+SVjSpVQX/tCAvztfJOLFuSzYo8vYsTQVg96WG2Y67HBtmw==\"], [\"X-Received\", \"by 10.31.94.73 with SMTP id s70mr7929382vkb.78.1471748152965; Sat, 20Aug 2016 19:55:52 -0700 (PDT)\"], [\"Mime-Version\", \"1.0\"], [\"Received\", \"by 10.103.65.8 with HTTP; Sat, 20 Aug 2016 19:55:12 -0700 (PDT)\"], [\"In-Reply-To\", \"<CADAruJqqhbmyM7AQeb03tnXSoEgS1iF+PR4UfgoYNaoqY99EbA@mail.gmail.com>\"], [\"References\", \"<CADAruJqqhbmyM7AQeb03tnXSoEgS1iF+PR4UfgoYNaoqY99EbA@mail.gmail.com>\"], [\"From\", \"Don Nguyen <thenugespeaks@gmail.com>\"], [\"Date\", \"Sat, 20 Aug 2016 22:55:12 -0400\"], [\"Message-Id\", \"<CAPpVSJhmowMGvf89gKv+ZDyOPG3BKt7QryYX52o8AOg7j8ccxA@mail.gmail.com>\"], [\"Subject\", \"Fwd: Apply to the Ingram New Works Lab!\"], [\"To\", \"\\\"admin@scriptocracy.net\\\" <admin@scriptocracy.net>\"], [\"Content-Type\", \"multipart/alternative; boundary=\\\"001a114e5d36db3fea053a8c1101\\\"\"]]","timestamp":"1471748154","token":"3cb05f4caac149b33239570b88816e7686d44848f32b6d11e8","signature":"24dd1a8c5d4704e2620e2d72ab02eabb0ff2d3fbc015eb1bd739431c6ab48870","body-plain":"---------- Forwarded message ----------\r\nFrom: Jonathan Alexandratos <jsalexan@gmail.com>\r\nDate: Wed, May 18, 2016 at 4:43 PM\r\nSubject: Apply to the Ingram New Works Lab!\r\nTo: meredith packer <meredithryanpacker@gmail.com>, Kari Bentley-Quinn <\r\nkari.bentleyquinn@gmail.com>, Laura Pestronk <laura@laurapestronk.com>, Don\r\nNguyen <thenugespeaks@gmail.com>, Elizabeth Seldin <Eseldin1@hotmail.com>,\r\n\"kristine m. reyes\" <kristine@kristinemreyes.com>, Lisa Huberman <\r\nlhuberman@gmail.com>,\"scott@taxdeductibletheatre.org\" <\r\nscott@taxdeductibletheatre.org>, Tyler Rivenbark <mygoodnamerocks@yahoo.com>,\r\nAmy Witting <amywitting@gmail.com>, Tori Keenan-Zelt <\r\nvictoria.keenan.zelt@gmail.com>, Mac Rogers  <mac.rogers@gmail.com>,\r\nMrinalini Kamath <mk@mkwriter.com>\r\n\r\n\r\nPlaywrights and Fellow (dit)Marsers,\r\n\r\nThe Ingram New Works Lab application just opened today.  It's due by June\r\n13th, 2016.  Here's the link:\r\n\r\n<http://goog_628537776>\r\nhttp://nashvillerep.org/ingram-new-works-application\r\n\r\nYou'd be committing a decent chunk of time, but the support (dramaturgical,\r\ntheatrical, creative, and monetary) you receive is invaluable.  Not to\r\nmention, with Tori and I now alums, there's a (dit)Mars legacy here!  (And,\r\nsince I didn't do anything to turn them off to us, feel free to name-drop\r\nme in your application if you think it'll help [I totally name-dropped\r\nTori, because she's awesome].)\r\n\r\nPlease let me know if you have any questions about this outstanding program!\r\n\r\nBest,\r\n\r\n\r\nJonathan\r\n","body-html":"<div dir=\"ltr\"><br><div class=\"gmail_quote\">---------- Forwarded message ----------<br>From: <b class=\"gmail_sendername\">Jonathan Alexandratos</b> <span dir=\"ltr\">&lt;<a href=\"mailto:jsalexan@gmail.com\">jsalexan@gmail.com</a>&gt;</span><br>Date: Wed, May 18, 2016 at 4:43 PM<br>Subject: Apply to the Ingram New Works Lab!<br>To: meredith packer &lt;<a href=\"mailto:meredithryanpacker@gmail.com\">meredithryanpacker@gmail.com</a>&gt;, Kari Bentley-Quinn &lt;<a href=\"mailto:kari.bentleyquinn@gmail.com\">kari.bentleyquinn@gmail.com</a>&gt;, Laura Pestronk &lt;<a href=\"mailto:laura@laurapestronk.com\">laura@laurapestronk.com</a>&gt;, Don Nguyen &lt;<a href=\"mailto:thenugespeaks@gmail.com\">thenugespeaks@gmail.com</a>&gt;, Elizabeth Seldin &lt;<a href=\"mailto:Eseldin1@hotmail.com\">Eseldin1@hotmail.com</a>&gt;, &quot;kristine m. reyes&quot; &lt;<a href=\"mailto:kristine@kristinemreyes.com\">kristine@kristinemreyes.com</a>&gt;, Lisa Huberman &lt;<a href=\"mailto:lhuberman@gmail.com\">lhuberman@gmail.com</a>&gt;, &quot;<a href=\"mailto:scott@taxdeductibletheatre.org\">scott@taxdeductibletheatre.org</a>&quot; &lt;<a href=\"mailto:scott@taxdeductibletheatre.org\">scott@taxdeductibletheatre.org</a>&gt;, Tyler Rivenbark &lt;<a href=\"mailto:mygoodnamerocks@yahoo.com\">mygoodnamerocks@yahoo.com</a>&gt;, Amy Witting &lt;<a href=\"mailto:amywitting@gmail.com\">amywitting@gmail.com</a>&gt;, Tori Keenan-Zelt &lt;<a href=\"mailto:victoria.keenan.zelt@gmail.com\">victoria.keenan.zelt@gmail.com</a>&gt;, Mac Rogers &lt;<a href=\"mailto:mac.rogers@gmail.com\">mac.rogers@gmail.com</a>&gt;, Mrinalini Kamath &lt;<a href=\"mailto:mk@mkwriter.com\">mk@mkwriter.com</a>&gt;<br><br><br><div dir=\"ltr\">Playwrights and Fellow (dit)Marsers,<div><br></div><div>The Ingram New Works Lab application just opened today.&nbsp; It&#39;s due by June 13th, 2016.&nbsp; Here&#39;s the link:</div><div><a href=\"http://goog_628537776\" target=\"_blank\"><br></a></div><div><a href=\"http://nashvillerep.org/ingram-new-works-application\" target=\"_blank\">http://nashvillerep.org/<wbr>ingram-new-works-application</a><br></div><div><br></div><div>You&#39;d be committing a decent chunk of time, but the support (dramaturgical, theatrical, creative, and monetary) you receive is invaluable.&nbsp; Not to mention, with Tori and I now alums, there&#39;s a (dit)Mars legacy here! &nbsp;(And, since I didn&#39;t do anything to turn them off to us, feel free to name-drop me in your application if you think it&#39;ll help [I totally name-dropped Tori, because she&#39;s awesome].)</div><div><br></div><div>Please let me know if you have any questions about this outstanding program!</div><div><br></div><div>Best,</div><div><br></div><div><br></div><div>Jonathan</div></div>\r\n</div><br></div>\r\n","stripped-html":"<div dir=\"ltr\"><br><div class=\"gmail_quote\">---------- Forwarded message ----------<br>From: <b class=\"gmail_sendername\">Jonathan Alexandratos</b> <span dir=\"ltr\">&lt;<ahref=\"mailto:jsalexan@gmail.com\">jsalexan@gmail.com</a>&gt;</span><br>Date: Wed, May 18, 2016 at 4:43 PM<br>Subject: Apply to the Ingram New Works Lab!<br>To: meredith packer &lt;<a href=\"mailto:meredithryanpacker@gmail.com\">meredithryanpacker@gmail.com</a>&gt;, Kari Bentley-Quinn &lt;<a href=\"mailto:kari.bentleyquinn@gmail.com\">kari.bentleyquinn@gmail.com</a>&gt;, Laura Pestronk &lt;<a href=\"mailto:laura@laurapestronk.com\">laura@laurapestronk.com</a>&gt;, Don Nguyen&lt;<a href=\"mailto:thenugespeaks@gmail.com\">thenugespeaks@gmail.com</a>&gt;, Elizabeth Seldin &lt;<a href=\"mailto:Eseldin1@hotmail.com\">Eseldin1@hotmail.com</a>&gt;, &quot;kristine m. reyes&quot; &lt;<a href=\"mailto:kristine@kristinemreyes.com\">kristine@kristinemreyes.com</a>&gt;, Lisa Huberman &lt;<a href=\"mailto:lhuberman@gmail.com\">lhuberman@gmail.com</a>&gt;, &quot;<a href=\"mailto:scott@taxdeductibletheatre.org\">scott@taxdeductibletheatre.org</a>&quot; &lt;<a href=\"mailto:scott@taxdeductibletheatre.org\">scott@taxdeductibletheatre.org</a>&gt;, Tyler Rivenbark &lt;<a href=\"mailto:mygoodnamerocks@yahoo.com\">mygoodnamerocks@yahoo.com</a>&gt;, Amy Witting &lt;<a href=\"mailto:amywitting@gmail.com\">amywitting@gmail.com</a>&gt;, Tori Keenan-Zelt &lt;<a href=\"mailto:victoria.keenan.zelt@gmail.com\">victoria.keenan.zelt@gmail.com</a>&gt;, Mac Rogers &lt;<a href=\"mailto:mac.rogers@gmail.com\">mac.rogers@gmail.com</a>&gt;, Mrinalini Kamath &lt;<a href=\"mailto:mk@mkwriter.com\">mk@mkwriter.com</a>&gt;<br><br><br><div dir=\"ltr\">Playwrights and Fellow (dit)Marsers,<div><br></div><div>The Ingram New Works Lab application just opened today.&nbsp; It&#39;s due by June 13th, 2016.&nbsp; Here&#39;s the link:</div><div><a href=\"http://goog_628537776\" target=\"_blank\"><br></a></div><div><a href=\"http://nashvillerep.org/ingram-new-works-application\" target=\"_blank\">http://nashvillerep.org/<wbr>ingram-new-works-application</a><br></div><div><br></div><div>You&#39;d be committing a decent chunk of time, but the support (dramaturgical, theatrical, creative, and monetary) you receive is invaluable.&nbsp; Not to mention, with Tori and I now alums, there&#39;s a (dit)Mars legacy here! &nbsp;(And, since I didn&#39;t do anything to turn them off to us, feel free to name-drop me in your application if you think it&#39;ll help [I totally name-dropped Tori, because she&#39;s awesome].)</div><div><br></div><div>Please let me know if you have any questions about this outstanding program!</div><div><br></div><div>Best,</div><div><br></div><div><br></div><div>Jonathan</div></div>\n</div><br></div>\n","stripped-text":"----------Forwarded message ----------\r\nFrom: Jonathan Alexandratos <jsalexan@gmail.com>\r\nDate: Wed, May 18, 2016 at 4:43 PM\r\nSubject: Apply to the Ingram New Works Lab!\r\nTo: meredith packer <meredithryanpacker@gmail.com>, Kari Bentley-Quinn <\r\nkari.bentleyquinn@gmail.com>, Laura Pestronk <laura@laurapestronk.com>, Don\r\nNguyen <thenugespeaks@gmail.com>, Elizabeth Seldin <Eseldin1@hotmail.com>,\r\n\"kristine m. reyes\" <kristine@kristinemreyes.com>, Lisa Huberman <\r\nlhuberman@gmail.com>, \"scott@taxdeductibletheatre.org\" <\r\nscott@taxdeductibletheatre.org>, Tyler Rivenbark <mygoodnamerocks@yahoo.com>,\r\nAmy Witting <amywitting@gmail.com>, Tori Keenan-Zelt <\r\nvictoria.keenan.zelt@gmail.com>, Mac Rogers<mac.rogers@gmail.com>,\r\nMrinalini Kamath <mk@mkwriter.com>\r\n\r\n\r\nPlaywrights and Fellow (dit)Marsers,\r\n\r\nThe Ingram New Works Lab application just opened today.  It's due by June\r\n13th, 2016.  Here's the link:\r\n\r\n<http://goog_628537776>\r\nhttp://nashvillerep.org/ingram-new-works-application\r\n\r\nYou'd be committing a decent chunk of time, but the support (dramaturgical,\r\ntheatrical, creative, and monetary) you receive is invaluable.  Not to\r\nmention,with Tori and I now alums, there's a (dit)Mars legacy here!  (And,\r\nsince I didn't do anything to turn them off to us, feel free to name-drop\r\nme in your application if you think it'll help [I totally name-dropped\r\nTori, because she's awesome].)\r\n\r\nPlease let me know if you have any questions about this outstanding program!","stripped-signature":"Best,\r\n\r\n\r\nJonathan"};
	  //var jsontext = this.request.body;
	   //console.log('http data received: ' + JSON.stringify(jsontext));
	   console.log('http data received...');
	   console.log('email sender = ' + jsontext.sender);
	   console.log('email subject = ' + jsontext.subject);
	   //console.log('email Message-Id = ' + jsontext['Message-Id]']);
	   //console.log('email body-html = ' + jsontext['body-html']);
	  //sample curl test command
	  //curl --data "lat=55&lon=24" http://localhost:3000/receive

	  //parse subject line for due date

	  var arrSplit = jsontext.subject.split('#');
	  var subject = arrSplit[0];
	  var arrDeadline;
	  var deadline = null;
	  var strEmailDeadline;
	  var isOpenEnded = false;
	  var isRecurring = false;
	  var sender = jsontext.sender;

		arrSplit.forEach( function(item){
		  //console.log('item = ' + item)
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
		  url: '',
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

    }
  });
});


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
