Template.filterBar.helpers({

	getTags: function(){
		return Tags.find({},{sort: ["tagName", "asc"]});
	}

});

Template.filterBar.events({

	'click .search-tags': function(e) {
		e.preventDefault();

		var searchText = $(e.target).text();

		console.log("search-tags click!" + searchText);

		Router.go('searchBarOpportunities', {_id: "Tags: " + searchText});;
	}

});

