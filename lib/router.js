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
      Meteor.subscribe('myscripts'),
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

//MyScriptsListController Controllers
MyScriptsListController = RouteController.extend({
  template: 'myscriptsList'
});


Router.map(function() {

   //Test route
 this.route('test', { path: '/test'});

  this.route('writingQuoteSubmit', {
    path: '/writing-quotes/submit',
    disableProgress: true
  });

this.route('dashboard', {
    path: '/',
    waitOn: function() {
      return [
        Meteor.subscribe('opportunities', { $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}),
        Meteor.subscribe('comments'),
        Meteor.subscribe('myscripts'),
        Meteor.subscribe('writingquotes'),
        Meteor.subscribe('users'),
        Meteor.subscribe('reportslog')
      ];
    }
  });

	this.route('help', {
	    path: '/help',
	    waitOn: function() {
	      return [
	        Meteor.subscribe('comments'),
	        Meteor.subscribe('users')
	      ];
	    }
	  });

		this.route('usersettings', {
				path: '/usersettings',
				waitOn: function() {
					return Meteor.subscribe('users');
				}
			});

	this.route('emailsubscription', {
		path: 'usersettings/emailsubscription',
		waitOn: function() {
			return Meteor.subscribe('users');
		}
	});

	this.route('register', {
		path: 'users/register',
		waitOn: function() {
			return Meteor.subscribe('users');
		}
	});


this.route('myScripts', {
    path: '/myscripts/',
    waitOn: function() {
      //return Meteor.subscribe('myscripts');
      return [
        Meteor.subscribe('myscripts'),
        Meteor.subscribe('opportunities')
      ];
    },
    controller: MyScriptsListController
  });


  this.route('myscriptPage', {
    path: '/myscripts/:_id',
    waitOn: function() {
      return [
        Meteor.subscribe('opportunities', this.params._id),
        Meteor.subscribe('comments', this.params._id),
        Meteor.subscribe('myscripts')
      ];
    },
    data: function() {
      return MyScripts.findOne(this.params._id);
    }
  });

  this.route('saveNote', {
    path: '/myscripts/saveNote/:_id',
    waitOn: function() {
      //return Meteor.subscribe('myscripts');
      return [
        Meteor.subscribe('myscripts', this.params._id),
        Meteor.subscribe('opportunities')
      ];
    },
    controller: MyScriptsListController
  });

  this.route('myScriptSubmit', {
    path: '/myscript/submit',
    disableProgress: true
  });

//Opportunity Routes

  this.route('opportunities', {
    path: '/opportunities/',
    controller: NewOpportunitiesListController
  });
  this.route('newOpportunities', {
    path: 'opportunities/new/:oppLimit?',
    controller: NewOpportunitiesListController
  });
  this.route('screenOpportunities', {
    path: 'opportunities/search/Screenwriting',
    controller: ScreenOpportunitiesListController
  });

  this.route('playOpportunities', {
    path: 'opportunities/search/Playwriting',
    controller: PlayOpportunitiesListController
  });

  this.route('tvOpportunities', {
    path: 'opportunities/search/Television',
    controller: TVOpportunitiesListController
  });

/*
  this.route('tagsOpportunities', {
    path: 'opportunities/search/:_id',
    controller: TagsOpportunitiesListController
  });
*/
  this.route('searchBarOpportunities', {
    path: 'opportunities/search/:_id',
    controller: SearchBarOpportunitiesListController
  });

	this.route('opportunityPage', {
		path: '/opportunities/:_id',
		waitOn: function() {
			return [
				Meteor.subscribe('opportunities', this.params._id),
        //Meteor.subscribe('opportunities', this.params._id, { $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}),
				Meteor.subscribe('comments', this.params._id),
        Meteor.subscribe('myscripts')
			];
		},
		data: function() {
			return Opportunities.findOne(this.params._id);
		}
	});

  this.route('opportunityByCategory', {
    path: '/opportunities/:_id/category?',
    waitOn: function() {
      return [
        Meteor.subscribe('opportunities', this.params._id),
        Meteor.subscribe('comments', this.params._id),
        Meteor.subscribe('myscripts')
      ];
    },
    data: function() {
      console.log("router.js: opportunity category id = " + this.params._id)
      return Opportunities.find({category: 'Screenwriting'}); }
  });

	this.route('opportunityEdit', {
		path: '/opportunities/:_id/edit',
		waitOn: function() {
			return [
        Meteor.subscribe('singleOpportunity', this.params._id),
        Meteor.subscribe('tags')
      ];
		},
		data: function() {
			console.log("router.js: opportunity edit id = " + this.params._id)
			return Opportunities.findOne(this.params._id);
    }
	});

	this.route('opportunitySubmit', {
		path: '/opportunity/submit',
    waitOn: function() {
      return Meteor.subscribe('tags');
    },
		disableProgress: true
	});

	this.route('opportunitiesList',
	{
		path: '/opportunity/:oppLimit?',
		controller: OpportunitiesListController
	});


});

var requireLogin = function() {
	if (! Meteor.user()) {
		if (Meteor.loggingIn())
			this.render(this.loadingTemplate);
		else
			this.render('accessDenied');

		this.stop();
	}
}

Router.onBeforeAction(requireLogin, {only: 'postSubmit'});
Router.onBeforeAction(requireLogin, {only: 'opportunitySubmit'});
Router.onBeforeAction(requireLogin, {only: 'myScriptSubmit'});
Router.onBeforeAction(requireLogin, {only: 'writingQuoteSubmit'});
Router.onBeforeAction(function() { clearErrors()});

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
