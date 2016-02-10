Template.actorsFilterBar.helpers({

	getActorTags: function(){

		return ActorTags.find({},{sort: ["tagName", "asc"]});
	}

});

Template.actorsFilterBar.events({

	'click .search-tags': function(e) {
		e.preventDefault();

		var searchText = $(e.target).text();

		console.log("search-tags actors click!" + searchText);

		//Router.go('searchBarOpportunities', {_id: "Tags: " + searchText});
		Router.current().searchTags(searchText);

	},
	'click .search-category': function(e) {
		e.preventDefault();

		var searchText = $(e.target).text();

		//Router.go('searchBarOpportunities', {_id: "Tags: " + searchText});
		Router.current().searchCategory(searchText);

	}

});
