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
