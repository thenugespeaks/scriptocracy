
Template.filterBarOpps.helpers({

	getTags: function(){
		return Tags.find({},{sort: ["tagName", "asc"]});
	},
	makeOppLocationMS: function(){

		var strLocationMS = '<select name="opp-location-multiselect" id="opp-location-multiselect" class="opp-location-multiselect" multiple="multiple" placeholder="Search Location">';
			//calling util function to return dd items
		 	strLocationMS = strLocationMS + locationDDItems + '</select>';
			return new Handlebars.SafeString(strLocationMS);
	},
	makeOppCategoryMS: function(){

		var strOppCatMS = '<select name="opp-category-multiselect" id="opp-category-multiselect" class="opp-category-multiselect" multiple="multiple" placeholder="Search Category">';
			strOppCatMS = strOppCatMS + '<option value="Playwriting" class="search-category">Playwriting</option>'
			strOppCatMS = strOppCatMS + '<option value="Screenwriting" class="search-category">Screenwriting</option>'
			strOppCatMS = strOppCatMS + '<option value="Television" class="search-category">Television</option>'
			strOppCatMS = strOppCatMS + '</select>';
			return new Handlebars.SafeString(strOppCatMS);
	},
	makeOppTagsMultiSelect: function(){

		var strTags = '<select id="opp-tags-multiselect" class="opp-tags-multiselect" multiple="multiple">';
			//calling util function to return dd items
			strTags = strTags + oppTagsDDItems + '</select>';
			return new Handlebars.SafeString(strTags);
	}

});

Template.filterBarOpps.events({
	'click .chkClear': function(e) {

		Session.set('searchOppCategoryParms', '');
		Session.set('searchOppTagParms', '');
		Session.set('searchOppLocationMSParms', '');
 		Session.set('searchOppDeadlineOnlyParms', '');

		$('#search').val('');

		//deselect MultiSelects
		resetMultiSelect('#opp-location-multiselect');
		resetMultiSelect('#opp-category-multiselect');
		resetMultiSelect('#opp-tags-multiselect');

		if (Session.get('searchNewOpps') == true){
			Session.set('searchNewOpps', false);
			Router.go('oppsIndex');
		} else {
			Router.current().searchMega('');
		}

	},
	'change #opp-location-multiselect': function (e) {
		var selLocation = $('#opp-location-multiselect').val();
		Session.set('searchOppLocationMSParms', selLocation);
		Router.current().searchMega(selLocation);
	},
	'change #opp-category-multiselect': function (e) {
		var selCategory = $('#opp-category-multiselect').val();
		Session.set('searchOppCategoryParms', selCategory);
		Router.current().searchMega(selCategory);
	},
	'change #opp-tags-multiselect': function (e) {
		var selOppTags = $('#opp-tags-multiselect').val();
		Session.set('searchOppTagParms', selOppTags);
		Router.current().searchMega(selOppTags);
	}
	// 'click .search-tags': function(e) {
	// 	e.preventDefault();
	//
	// 	var searchText = $(e.target).text();
	//
	// 	console.log("search-tags click!" + searchText);
	//
	// 	//Router.go('searchBarOpportunities', {_id: "Tags: " + searchText});
	// 	Router.current().searchTags(searchText);
	//
	// },
	// 'click .search-category': function(e) {
	// 	e.preventDefault();
	//
	// 	var searchText = $(e.target).text();
	//
	// 	//Router.go('searchBarOpportunities', {_id: "Tags: " + searchText});
	// 	Router.current().searchCategory(searchText);
	//
	// }

});
