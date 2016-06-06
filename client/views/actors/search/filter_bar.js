Template.actorsFilterBar.helpers({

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
			Session.set('searchLocationParms', '');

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
	'change #opp-location': function(e) {
		//e.preventDefault();

		var selLocation = $("#opp-location").val();

		//var searchText = $('.chkSearchCategory').val();
		debugger;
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
