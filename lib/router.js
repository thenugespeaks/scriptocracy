Router.configure({
	layoutTemplate: 'layout',
	loadingTemplate: 'loading',
	waitOn: function() {
		return [Meteor.subscribe('notifications')]
	}
});

//Router Controllers
PostsListController = RouteController.extend({
  template: 'postsList',
  increment: 5, 
  limit: function() { 
    return parseInt(this.params.postsLimit) || this.increment; 
  },
  findOptions: function() {
    return {sort: this.sort, limit: this.limit()};
  },
  waitOn: function() {
    return Meteor.subscribe('posts', this.findOptions());
  },
  posts: function() {
    return Posts.find({}, this.findOptions());
  },
  data: function() {
    var hasMore = this.posts().fetch().length === this.limit();
    return {
      posts: this.posts(),
      nextPath: hasMore ? this.nextPath() : null
    };
  }
});
NewPostsListController = PostsListController.extend({
  sort: {submitted: -1, _id: -1},
  nextPath: function() {
    return Router.routes.newPosts.path({postsLimit: this.limit() + this.increment})
  }
});
BestPostsListController = PostsListController.extend({
  sort: {votes: -1, submitted: -1, _id: -1},
  nextPath: function() {
    return Router.routes.bestPosts.path({postsLimit: this.limit() + this.increment})
  }
});


//Opportunities Controllers
OpportunitiesListController = RouteController.extend({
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
      Meteor.subscribe('opportunities', this.findOptions()),
      Meteor.subscribe('myscripts')
      ];
  },
  opportunities: function() {
    return Opportunities.find({}, this.findOptions());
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
ScreenOpportunitiesListController = OpportunitiesListController.extend({
  sort: {submitted: -1, _id: -1},
  nextPath: function() {
    return Router.routes.screenOpportunities.path({oppLimit: this.limit() + this.increment})
  }
});
PlayOpportunitiesListController = OpportunitiesListController.extend({
  sort: {submitted: -1, _id: -1},
  nextPath: function() {
    return Router.routes.playOpportunities.path({oppLimit: this.limit() + this.increment})
  }
});

//MyScriptsListController Controllers
MyScriptsListController = RouteController.extend({
  template: 'myscriptsList'
});


Router.map(function() {	

   //Test route
 this.route('test', { path: '/test'});

this.route('dashboard', {
    path: '/',
    waitOn: function() {
      return [
        Meteor.subscribe('opportunities'),
        Meteor.subscribe('comments'),
        Meteor.subscribe('myscripts')
      ]; 
    }
  });

/*

this.route('home', {
    path: '/',
    controller: NewOpportunitiesListController
  });*/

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
  this.route('bestOpportunities', {
    path: 'opportunities/best/:oppLimit?',
    controller: BestOpportunitiesListController
  });
  this.route('screenOpportunities', {
    path: 'opportunities/screen/:oppLimit?',
    controller: ScreenOpportunitiesListController
  });
  this.route('playOpportunities', {
    path: 'opportunities/play/:oppLimit?',
    controller: PlayOpportunitiesListController
  });

	this.route('opportunityPage', {
		path: '/opportunities/:_id',
		waitOn: function() {
			return [
				Meteor.subscribe('opportunities', this.params._id),
				Meteor.subscribe('comments', this.params._id),
        Meteor.subscribe('myscripts')
			]; 
		},
		data: function() {
			return Opportunities.findOne(this.params._id);
		}
	});

	this.route('opportunityEdit', {
		path: '/opportunities/:_id/edit',
		waitOn: function() {
			return Meteor.subscribe('singleOpportunity', this.params._id);
		},
		data: function() { 
			console.log("router.js: opportunity edit id = " + this.params._id)
			return Opportunities.findOne(this.params._id); }
	});

	this.route('opportunitySubmit', {
		path: '/opportunity/submit',
		disableProgress: true
	});

	this.route('opportunitiesList', 
	{ 
		path: '/opportunity/:oppLimit?',
		controller: OpportunitiesListController
	});

    // ..

//Post Routes
/*
this.route('home', {
    path: '/',
    controller: NewPostsListController
  });
*/
  this.route('newPosts', {
    path: '/new/:postsLimit?',
    controller: NewPostsListController
  });
  this.route('bestPosts', {
    path: '/best/:postsLimit?',
    controller: BestPostsListController
  });
  // ..

  this.route('postPage', {
    path: '/posts/:_id',
    waitOn: function() {
      return [
        Meteor.subscribe('singlePost', this.params._id),
        Meteor.subscribe('comments', this.params._id)
      ]; 
    },
    data: function() {
      return Posts.findOne(this.params._id);
    }
  });

  this.route('postEdit', {
    path: '/posts/:_id/edit',
    waitOn: function() {
      return Meteor.subscribe('singlePost', this.params._id);
    },
    data: function() { 
      console.log("router.js: post edit id = " + this.params._id)
      return Posts.findOne(this.params._id); }
  });

  this.route('postSubmit', {
    path: '/submit',
    disableProgress: true
  });

  this.route('postsList', 
  { 
    path: '/:postsLimit?',
    controller: PostsListController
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
Router.onBeforeAction(function() { clearErrors()});


