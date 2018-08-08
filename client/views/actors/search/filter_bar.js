Template.actorsFilterBar.helpers({
	makeTagsMultiSelect: function(){
		var actorTags = ActorTags.find({},{sort: ["tagName", "asc"]}).fetch();
		var strTagsMS = '<select id="tags-multiselect" class="tags-multiselect" multiple="multiple" placeholder="Search Skills/Attributes">';
		strTagsMS = strTagsMS + actorTagsDDItems + '</select>';
		return new Handlebars.SafeString(strTagsMS);

	},
	makeEthnicityMultiSelect: function(){
		var strEthnicityMS = '<select id="ethnicity-multiselect" class="ethnicity-multiselect" multiple="multiple" placeholder="Search Ethnicity">';
			strEthnicityMS = strEthnicityMS + ethnicityDDItems + '</select>';
			return new Handlebars.SafeString(strEthnicityMS);

	},
	makeUnionStatusMS: function(){
		var strUnionMS = '<select id="union-status-multiselect" class="union-status-multiselect" multiple="multiple" placeholder="Search Union Status">';
			// strUnionMS = strUnionMS + '<option value="Nonunion">Nonunion</option>';
			strUnionMS = strUnionMS + '<option value="SAG-AFTRA">SAG-AFTRA</option>';
			strUnionMS = strUnionMS + '<option value="Equity">Equity</option>';
			strUnionMS = strUnionMS + '</select>';
			return new Handlebars.SafeString(strUnionMS);

	},
	makeGenderMS: function(){
		var strGenderMS = '<select id="gender-multiselect" class="gender-multiselect" multiple="multiple" placeholder="Search Gender">';
			strGenderMS = strGenderMS + '<option value="M">Male</option>';
			strGenderMS = strGenderMS + '<option value="F">Female</option>';
			strGenderMS = strGenderMS + '<option value="T">Transgender</option>';
			strGenderMS = strGenderMS + '</select>';
			return new Handlebars.SafeString(strGenderMS);

	},
	makeLocationMultiSelect: function(){

		var strLocationMS = '<select name="location-multiselect" id="location-multiselect" class="location-multiselect" multiple="multiple" placeholder="Search Location">';
			//calling util function to return dd items
			strLocationMS = strLocationMS + locationDDItems + '</select>';
			return new Handlebars.SafeString(strLocationMS);

	},
	getActorTags: function(){

		return ActorTags.find({},{sort: ["tagName", "asc"]});
	},
	// preselectLocation: function(Location){
	//
	//  	//preselect dropdowns
	// 	Meteor.defer(function() {
	// 		$("#opp-location").val(Session.get("searchLocationParms"));
	//
	// 		});
	// },
	// preCheckSearchTags: function(){
	//
    //     Meteor.defer(function() {
	// 		var searchTagParms = Session.get('searchTagParms');
	// 		var searchCategoryParms = Session.get('searchCategoryParms');
	// 		var arrTags;
	// 		var arrCategory;
	//
	// 		if (searchTagParms != '' && searchTagParms != null && searchTagParms != 'undefined'){
	// 			arrTags = Session.get('searchTagParms').split(",");
	// 		}
	// 		if (searchCategoryParms != '' && searchCategoryParms != null && searchCategoryParms != 'undefined'){
	// 			arrCategory = Session.get('searchCategoryParms').split(",");
	// 		}
	//
	// 		$(':checkbox').each(function() {
	// 			if (this.className == 'chkSearchTags'){
	// 				if (arrTags != null)
	// 	            {
	// 	                if (arrTags.length > 0)
	// 	                {
	// 	                    for (var i in arrTags) {
	// 							if (this.value == arrTags[i]){
	// 								this.checked = true;
	// 								//$('#' + tagId['_id']).prop('checked', true);
	// 							}
	// 	                    }
	// 	                }
	// 	            }
	// 			}
	// 			if (this.className == 'chkSearchCategory'){
	// 				if (arrCategory != null)
	// 	            {
	// 	                if (arrCategory.length > 0)
	// 	                {
	// 	                    for (var i in arrCategory) {
	// 							if (this.value == arrCategory[i]){
	// 								this.checked = true;
	// 								//$('#' + tagId['_id']).prop('checked', true);
	// 							}
	// 	                    }
	// 	                }
	// 	            }
	// 			}
	//
	// 		});
	//
    //     });
	//
    // }

});

Template.actorsFilterBar.events({
	'click .chkClear': function(e) {

		Session.set('searchCategoryParms', '');
		Session.set('searchTagParms', '');
		Session.set('searchActorTextParms', '');
		Session.set('searchLocationMSParms', '');
		Session.set('searchEthnicityParms', '');
		Session.set('searchUnionParms', '');
		Session.set('searchEquityParms', '');
		Session.set('searchGenderParms', '');
		Session.set('searchTagsParms', '');
		Session.set('searchAgeMin', '');
		Session.set('searchAgeMax', '');

		$('#search').val('');

		//deselect MultiSelects
		resetMultiSelect('#ethnicity-multiselect');
		resetMultiSelect('#location-multiselect');
		resetMultiSelect('#gender-multiselect');
		resetMultiSelect('#union-multiselect');
		resetMultiSelect('#tags-multiselect');

		if (Session.get('searchNewActors') == true){
			Session.set('searchNewActors', false);
			Router.go('actorsIndex');
		} else {
			Router.current().searchMega('');
		}

	},
	'change #gender-multiselect': function (e) {
		var selGender = $('#gender-multiselect').val();
		Session.set('searchGenderParms', selGender);
		Router.current().searchMega(selGender);
	},
	'change #ethnicity-multiselect': function (e) {
		var selEthnicity = $('#ethnicity-multiselect').val();
		Session.set('searchEthnicityParms', selEthnicity);
		Router.current().searchMega(selEthnicity);
	},
	'change #union-status-multiselect': function (e) {
		var selUnionStatus = $('#union-status-multiselect').val();
		Session.set('searchUnionParms', selUnionStatus);
		Router.current().searchMega(selUnionStatus);
	},
	'change #location-multiselect': function (e) {
		var selLocation = $('#location-multiselect').val();
		Session.set('searchLocationMSParms', selLocation);
		Router.current().searchMega(selLocation);
	},
	'change #tags-multiselect': function (e) {
		var selTags = $('#tags-multiselect').val();
		Session.set('searchTagsParms', selTags);
		Router.current().searchMega(selTags);
	},
	// 'click .search-tags': function(e) {
	// 	e.preventDefault();
	//
	// 	var searchText = $(e.target).text();
	//
	// 	console.log("search-tags actors click!" + searchText);
	//
	// 	//Router.go('searchBarOpportunities', {_id: "Tags: " + searchText});
	// 	Router.current().searchTags(searchText);
	//
	// },
	// 'click .search-category': function(e) {
	// 	e.preventDefault();
	// 	//Router.go('searchBarOpportunities', {_id: "Tags: " + searchText});
	// 	Router.current().searchCategory(searchText);
	//
	// },
	// 'click .chkSearchCategory': function(e) {
	// 	//e.preventDefault();
	//
	// 	//loop through all checkboxes and build filter list
	// 	var str = "";
	//
	// 	$(':checkbox').each(function() {
	// 		if(this.checked){
	// 			str += this.value + ',';
	// 		}
	// 	    //str += this.checked ? "1," : "0,";
	// 	});
	//
	// 	str = str.substr(0, str.length - 1);    //Remove the trailing comma
	//
	// 	//var searchText = $('.chkSearchCategory').val();
	// 	Session.set('searchCategoryParms', str);
	// 	Router.current().searchMega(str);
	//
	// },
	'click .chkSearchSAG-AFTRA': function(e) {
		var checkedSAGAFTRA = "";
		if($(e.target).find('[name=chkSearchSAG-AFTRA]').context.checked){
            checkedSAGAFTRA = $(e.target).find('[name=chkSearchSAG-AFTRA]').context.value;
        }
		Session.set('searchSAG-AFTRA-Parms', checkedSAGAFTRA);
		Router.current().searchMega(checkedSAGAFTRA);
	},
	'click .chkSearchEquity': function(e) {
		var checkedEquity = "";
		if($(e.target).find('[name=chkSearchEquity]').context.checked){
            checkedEquity = $(e.target).find('[name=chkSearchEquity]').context.value;
        }
		Session.set('searchEquityParms', checkedEquity);
		Router.current().searchMega(checkedEquity);
	},
	'change #opp-location': function(e) {
		//e.preventDefault();

		var selLocation = $("#opp-location").val();

		//var searchText = $('.chkSearchCategory').val();
		Session.set('searchLocationParms', selLocation);
		Router.current().searchMega(selLocation);

	},
	'click .chkSearchTags': function(e) {
		//e.preventDefault();

		//loop through all checkboxes and build filter list
		var str = "";

		$(':checkbox').each(function() {
			if (this.className == 'chkSearchTags'){
				if(this.checked){
					if (this.value == 'All'){
						Session.set('searchTagParms', '');
						str = this.value;
					} else {
						str += this.value + ',';
					}

				}
			}
		});

		str = str.substr(0, str.length - 1);    //Remove the trailing comma

		Session.set('searchTagParms', str);
		Router.current().searchMega(str);

	}

});
