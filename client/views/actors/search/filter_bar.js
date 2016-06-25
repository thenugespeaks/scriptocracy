Template.actorsFilterBar.helpers({
	makeTagsMultiSelect: function(){
		var actorTags = ActorTags.find({},{sort: ["tagName", "asc"]}).fetch();
		var strTagsMS = '<select id="tags-multiselect" class="tags-multiselect" multiple="multiple" placeholder="Search Skills/Attributes">';

		for (i = 0; i < actorTags.length; i++)
		{
			strTagsMS = strTagsMS + '<option value="'+actorTags[i].tagName+'">'+actorTags[i].tagName+'</option>';
		}

		strTagsMS = strTagsMS + '</select>';
		return new Handlebars.SafeString(strTagsMS);

	},
	makeEthnicityMultiSelect: function(){
		var strEthnicityMS = '<select id="ethnicity-multiselect" class="ethnicity-multiselect" multiple="multiple" placeholder="Search Ethnicity">';
			strEthnicityMS = strEthnicityMS + '<option value="Caucasian">Caucasian</option>';
			strEthnicityMS = strEthnicityMS + '<option value="African American">African American</option>';
			strEthnicityMS = strEthnicityMS + '<option value="Hispanic">Hispanic</option>';
			strEthnicityMS = strEthnicityMS + '<option value="East Asian">East Asian</option>';
			strEthnicityMS = strEthnicityMS + '<option value="Filipino">Filipino</option>';
			strEthnicityMS = strEthnicityMS + '<option value="South Asian">South Asian</option>';
			strEthnicityMS = strEthnicityMS + '<option value="SouthEast Asian / Pacific Islander">SouthEast Asian / Pacific Islander</option>';
			strEthnicityMS = strEthnicityMS + '<option value="Native American">Native American</option>';
			strEthnicityMS = strEthnicityMS + '<option value="Middle Eastern">Middle Eastern</option>';
			strEthnicityMS = strEthnicityMS + '<option value="African Descent">African Descent</option>';
			strEthnicityMS = strEthnicityMS + '</select>';
			return new Handlebars.SafeString(strEthnicityMS);

	},
	makeUnionStatusMS: function(){
		var strUnionMS = '<select id="union-status-multiselect" class="union-status-multiselect" multiple="multiple" placeholder="Search Union Status">';
			strUnionMS = strUnionMS + '<option value="Nonunion">Nonunion</option>';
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
			strLocationMS = strLocationMS + '<optgroup label="Popular Cities" class="group-1">';
			strLocationMS = strLocationMS + '<option value="New York">New York</option>';
			strLocationMS = strLocationMS + '<option value="Chicago">Chicago</option>';
			strLocationMS = strLocationMS + '<option value="Boston">Boston</option>';
			strLocationMS = strLocationMS + '<option value="Los Angeles">Los Angeles</option>';
			strLocationMS = strLocationMS + '<option value="Minneapolis">Minneapolis</option>';
			strLocationMS = strLocationMS + '<option value="San Francisco">San Francisco</option>';
			strLocationMS = strLocationMS + '</optgroup>';
			strLocationMS = strLocationMS + '<optgroup label="Other Cities" class="group-2">';
			strLocationMS = strLocationMS + '<option value="Alabama">Alabama</option>';
			strLocationMS = strLocationMS + '<option value="Alaska">Alaska</option>';
			strLocationMS = strLocationMS + '<option value="Arizona">Arizona</option>';
			strLocationMS = strLocationMS + '<option value="Arkansas">Arkansas</option>';
			strLocationMS = strLocationMS + '<option value="California">California</option>';
			strLocationMS = strLocationMS + '<option value="Colorado">Colorado</option>';
			strLocationMS = strLocationMS + '<option value="Connecticut">Connecticut</option>';
			strLocationMS = strLocationMS + '<option value="Delaware">Delaware</option>';
			strLocationMS = strLocationMS + '<option value="Washington, D.C">Washington, D.C</option>';
			strLocationMS = strLocationMS + '<option value="Florida">Florida</option>';
			strLocationMS = strLocationMS + '<option value="Georgia">Georgia</option>';
			strLocationMS = strLocationMS + '<option value="Hawaii">Hawaii</option>';
			strLocationMS = strLocationMS + '<option value="Idaho">Idaho</option>';
			strLocationMS = strLocationMS + '<option value="Illinois">Illinois</option>';
			strLocationMS = strLocationMS + '<option value="Indiana">Indiana</option>';
			strLocationMS = strLocationMS + '<option value="Iowa">Iowa</option>';
			strLocationMS = strLocationMS + '<option value="Kansas">Kansas</option>';
			strLocationMS = strLocationMS + '<option value="Kentucky">Kentucky</option>';
			strLocationMS = strLocationMS + '<option value="Louisiana">Louisiana</option>';
			strLocationMS = strLocationMS + '<option value="Maine">Maine</option>';
			strLocationMS = strLocationMS + '<option value="Maryland">Maryland</option>';
			strLocationMS = strLocationMS + '<option value="Massachusetts">Massachusetts</option>';
			strLocationMS = strLocationMS + '<option value="Michigan">Michigan</option>';
			strLocationMS = strLocationMS + '<option value="Minnesota">Minnesota</option>';
			strLocationMS = strLocationMS + '<option value="Mississippi">Mississippi</option>';
			strLocationMS = strLocationMS + '<option value="Missouri">Missouri</option>';
			strLocationMS = strLocationMS + '<option value="Montana">Montana</option>';
			strLocationMS = strLocationMS + '<option value="Nebraska">Nebraska</option>';
			strLocationMS = strLocationMS + '<option value="Nevada">Nevada</option>';
			strLocationMS = strLocationMS + '<option value="New Hampshire">New Hampshire</option>';
			strLocationMS = strLocationMS + '<option value="New Jersey">New Jersey</option>';
			strLocationMS = strLocationMS + '<option value="New Mexico">New Mexico</option>';
			strLocationMS = strLocationMS + '<option value="North Carolina">North Carolina</option>';
			strLocationMS = strLocationMS + '<option value="North Dakota">North Dakota</option>';
			strLocationMS = strLocationMS + '<option value="Ohio">Ohio</option>';
			strLocationMS = strLocationMS + '<option value="Oklahoma">Oklahoma</option>';
			strLocationMS = strLocationMS + '<option value="Oregon">Oregon</option>';
			strLocationMS = strLocationMS + '<option value="Pennsylvania">Pennsylvania</option>';
			strLocationMS = strLocationMS + '<option value="Rhode Island">Rhode Island</option>';
			strLocationMS = strLocationMS + '<option value="South Carolina">South Carolina</option>';
			strLocationMS = strLocationMS + '<option value="South Dakota">South Dakota</option>';
			strLocationMS = strLocationMS + '<option value="Tennessee">Tennessee</option>';
			strLocationMS = strLocationMS + '<option value="Texas">Texas</option>';
			strLocationMS = strLocationMS + '<option value="Utah">Utah</option>';
			strLocationMS = strLocationMS + '<option value="Vermont">Vermont</option>';
			strLocationMS = strLocationMS + '<option value="Virginia">Virginia</option>';
			strLocationMS = strLocationMS + '<option value="Washington">Washington</option>';
			strLocationMS = strLocationMS + '<option value="West Virginia">West Virginia</option>';
			strLocationMS = strLocationMS + '<option value="Wisconsin">Wisconsin</option>';
			strLocationMS = strLocationMS + '<option value="Wyoming">Wyoming</option>';
			strLocationMS = strLocationMS + '</optgroup>';
			strLocationMS = strLocationMS + '<optgroup label="International Cities" class="group-3">';
			strLocationMS = strLocationMS + '<option value="Canada">Canada</option>';
			strLocationMS = strLocationMS + '<option value="United Kingdom">United Kingdom</option>';
			strLocationMS = strLocationMS + '<option value="Australia">Australia</option>';
			strLocationMS = strLocationMS + '<option value="Edinburgh, Scotland">Edinburgh, Scotland</option>';
			strLocationMS = strLocationMS + '<option value="New Zealand">New Zealand</option>';
			strLocationMS = strLocationMS + '<option value="Scotland">Scotland</option>';
			strLocationMS = strLocationMS + '</optgroup>';
			strLocationMS = strLocationMS + '</select>';
			return new Handlebars.SafeString(strLocationMS);

	},
	getActorTags: function(){

		return ActorTags.find({},{sort: ["tagName", "asc"]});
	},
	preselectLocation: function(Location){

	 	//preselect dropdowns
		Meteor.defer(function() {
			$("#opp-location").val(Session.get("searchLocationParms"));

			});
	},
	preCheckSearchTags: function(){

        Meteor.defer(function() {
			var searchTagParms = Session.get('searchTagParms');
			var searchCategoryParms = Session.get('searchCategoryParms');
			var arrTags;
			var arrCategory;

			if (searchTagParms != '' && searchTagParms != null && searchTagParms != 'undefined'){
				arrTags = Session.get('searchTagParms').split(",");
			}
			if (searchCategoryParms != '' && searchCategoryParms != null && searchCategoryParms != 'undefined'){
				arrCategory = Session.get('searchCategoryParms').split(",");
			}

			$(':checkbox').each(function() {
				if (this.className == 'chkSearchTags'){
					if (arrTags != null)
		            {
		                if (arrTags.length > 0)
		                {
		                    for (var i in arrTags) {
								if (this.value == arrTags[i]){
									this.checked = true;
									//$('#' + tagId['_id']).prop('checked', true);
								}
		                    }
		                }
		            }
				}
				if (this.className == 'chkSearchCategory'){
					if (arrCategory != null)
		            {
		                if (arrCategory.length > 0)
		                {
		                    for (var i in arrCategory) {
								if (this.value == arrCategory[i]){
									this.checked = true;
									//$('#' + tagId['_id']).prop('checked', true);
								}
		                    }
		                }
		            }
				}

			});

        });

    }

});

Template.actorsFilterBar.events({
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
	'click .search-tags': function(e) {
		e.preventDefault();

		var searchText = $(e.target).text();

		console.log("search-tags actors click!" + searchText);

		//Router.go('searchBarOpportunities', {_id: "Tags: " + searchText});
		Router.current().searchTags(searchText);

	},
	'click .search-category': function(e) {
		e.preventDefault();
		//Router.go('searchBarOpportunities', {_id: "Tags: " + searchText});
		Router.current().searchCategory(searchText);

	},
	'click .chkClear': function(e) {

		if(e.target.checked){
			Session.set('searchCategoryParms', '');
			Session.set('searchTagParms', '');
			Session.set('searchActorTextParms', '');
			Session.set('searchLocationMSParms', '');
			Session.set('searchEthnicityParms', '');
			Session.set('searchUnionParms', '');
			Session.set('searchEquityParms', '');
			Session.set('searchGenderParms', '');
			Session.set('searchTagsParms', '');

			$('#search').val('');

			//deselect MultiSelects
			$('option', $('#ethnicity-multiselect')).each(function(element) {
			  $(this).removeAttr('selected').prop('selected', false);
			  });
			 // $('#ethnicity-multiselect').multiselect('destroy');
			 // $('#ethnicity-multiselect').multiselect('rebuild');
				$(':checkbox').each(function() {
					this.checked = false;
				});

			$('option', $('#location-multiselect')).each(function(element) {
			  $(this).removeAttr('selected').prop('selected', false);
			  });
			 // $('#location-multiselect').multiselect('destroy');
			  //$('#location-multiselect').multiselect('rebuild');
				$(':checkbox').each(function() {
					this.checked = false;
				});

			$('option', $('#gender-multiselect')).each(function(element) {
			  $(this).removeAttr('selected').prop('selected', false);
			  });
			 // $('#gender-multiselect').multiselect('destroy');
			  //$('#gender-multiselect').multiselect('rebuild');
				$(':checkbox').each(function() {
					this.checked = false;
				});
			$('option', $('#union-multiselect')).each(function(element) {
			  $(this).removeAttr('selected').prop('selected', false);
			  });
			   //$('#union-multiselect').multiselect('destroy');
			  //$('#union-multiselect').multiselect('rebuild');
				$(':checkbox').each(function() {
					this.checked = false;
				});
			$('option', $('#tags-multiselect')).each(function(element) {
			  $(this).removeAttr('selected').prop('selected', false);
			  });
			   //$('#union-multiselect').multiselect('destroy');
			  //$('#union-multiselect').multiselect('rebuild');
				$(':checkbox').each(function() {
					this.checked = false;
				});
		}

		Router.current().searchMega('');

	},
	'click .chkSearchCategory': function(e) {
		//e.preventDefault();

		//loop through all checkboxes and build filter list
		var str = "";

		$(':checkbox').each(function() {
			if(this.checked){
				str += this.value + ',';
			}
		    //str += this.checked ? "1," : "0,";
		});

		str = str.substr(0, str.length - 1);    //Remove the trailing comma

		//var searchText = $('.chkSearchCategory').val();
		Session.set('searchCategoryParms', str);
		Router.current().searchMega(str);

	},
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
