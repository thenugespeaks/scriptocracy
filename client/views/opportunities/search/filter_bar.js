Template.opportunitiesList.events({

	'click .search-tags': function(e) {
		e.preventDefault();

		var searchText = $(e.target).text();

		console.log("search-tags click!" + searchText);

		Router.go('searchBarOpportunities', {_id: "Tags: " + searchText});;
	}

});

