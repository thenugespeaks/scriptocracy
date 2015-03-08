Template.opportunitiesList.helpers({
	/* get subscribtion from server with parameter criteria, and sort/limit */
	subscriptions: function() {
		var sort = MeteorisGridView.getSorting();
		sort.limit = this.limit();

		this.subscription = this.subs.subscribe('opportunities', this.getCriteria(), sort);
	},
	/* @override getCriteria */
	getCriteria: function() {
			var search = this.params.query.q ? this.params.query.q : "";
			return {
				$or: [
			{title: {$regex: search, $options: 'i'}},
		{content: {$regex: search, $options: 'i'}},
		]
	};
	},
	index: function() {
		var sort = MeteorisGridView.getSorting();
		sort.limit = this.limit();
		var models = Posts.find(this.getCriteria(), sort);

		return this.render('postsIndex', {
			data: {
				ready: this.subscription.ready,
				isEmpty: models.count() === 0 ? true : false,
				models: models,
				hasMore: this.limit() == models.fetch().length ? this.route.path({limit: this.limit() + this.increment}) : null,
			}
		});
	},
	view: function() {
		return this.render('postsView', {
			data: {
				model: this._loadModel(this.getId()),
			}
		});
	},
	/* private get user input docs */
	_getDoc: function(t) {
		return {
			title: t.find('#title').value,
			content: t.find('#content').value,
		};
	},
	opportunitiesWithRank: function(category){
		this.opportunities.rewind();
		console.log("category = " + category);
		return this.opportunities.map(function(opportunities, index, cursor) {
			opportunities._rank = index;

			//iterate through and remove opps based on blacklist
			var myArr = new Array();
			var strBlackList = "";


			// Wait for user to resume.
			//debugger

    //var item;

    var items = Meteor.users.find({_id : Meteor.userId() },{'oppBlacklist': true,'_id':0});
		console.log("items count = " + items.count());

		if (items.fields != undefined){

			items.forEach(function(item) {

				item = items.next();

				strBlackList = item.oppBlacklist;

				console.log("strBlackList = " + strBlackList);

				//print(strBlackList.toString());
				strBlackList = strBlackList.toString();

				myArr = strBlackList.split(",");


			});
			while(items.hasNext()) {

				item = items.next();

				strBlackList = item.oppBlacklist;
				//print(strBlackList.toString());
				strBlackList = strBlackList.toString();

				myArr = strBlackList.split(",");

			}

			return opportunities.find({ $and: [{_id: {$nin: myArr}}, { deadline: {$gte: new Date()}},{ $or: [{userId: Meteor.userId() }, {createdByAdmin: '1'}]}]}, {sort: ["deadline", "desc"]});

		}
		else {
			//return opportunities.find({ deadline: {$gte: new Date()}},{ $or: [{userId: Meteor.userId() }, {createdByAdmin: '1'}]}, {sort: ["deadline", "desc"]});
			return opportunities;
		}




			//return opportunities;
		});
	},
	hasMoreOportunities: function() {
		this.opportunities.rewind();
		return Router.current().limit() == this.opportunities.fetch().length;
	},
	oppListOppWatchList: function(){
			//alert("userid = " + Meteor.userId());
			//return Opportunities.find({watchers: {userId: Meteor.userId()}},{sort: ["deadline", "desc"]});
			return Opportunities.find({'watchers.userId' : Meteor.userId()},{title: 1, deadline: 1}, {sort: {deadline: 1}});

	},
	oppSearch: function(filterParm){
			//alert("userid = " + Meteor.userId());
			return Opportunities.find({category: filterParm});

	},
	getScriptList: function(){
		console.log("getScriptList for user " + Meteor.userId());
		console.log("getScriptList count " + MyScripts.find({userId: Meteor.userId()}).count());
		return MyScripts.find({userId: Meteor.userId()});
	},
	getTrendingOpps: function() {
		//return Opportunities.find({deadline: {"$gt": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]]});
		//return Opportunities.find({deadline: {"$gte": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
		return Opportunities.find({ $and: [{ deadline: {$gte: new Date()}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}] }, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
	},
	/* event searching data by user input with parameter */
	search: function(t) {
		console.log('search value = ' +  t.find('#search').value);
		Router.go('searchBarOpportunities', {limit: this.limit()}, {query: "q=" + t.find('#search').value});
	},
	getTypeAheadValues: function(){

		//var opportunities = Opportunities.find();
		//var opportunities =  Opportunities.find({ $and: [{ deadline: {$gte: new Date()}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]});
		var opportunities =  Opportunities.find({ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]});
		var taVals = '';

		opportunities.forEach(function (opp)
  		{
  			taVals = taVals + '"' + opp.title + '",';
  		});

  		taVals = taVals.replace(/,\s*$/, "");
		taVals = taVals + ',"Location: New York",';
		taVals = taVals + '"Location: Boston",';
		taVals = taVals + '"Location: Chicago",';
		taVals = taVals + '"Location: Los Angeles",';
		taVals = taVals + '"Location: Minneapolis",';
		taVals = taVals + '"Location: San Francisco",';
		taVals = taVals + '"Location: Alabama",';
		taVals = taVals + '"Location: Alaska",';
		taVals = taVals + '"Location: Arizona",';
		taVals = taVals + '"Location: Arkansas",';
		taVals = taVals + '"Location: California",';
		taVals = taVals + '"Location: Colorado",';
		taVals = taVals + '"Location: Connecticut",';
		taVals = taVals + '"Location: Delaware",';
		taVals = taVals + '"Location: Washington, D.C",';
		taVals = taVals + '"Location: Florida",';
		taVals = taVals + '"Location: Georgia",';
		taVals = taVals + '"Location: Hawaii",';
		taVals = taVals + '"Location: Idaho",';
		taVals = taVals + '"Location: Illinois",';
		taVals = taVals + '"Location: Indiana",';
		taVals = taVals + '"Location: Iowa",';
		taVals = taVals + '"Location: Kansas",';
		taVals = taVals + '"Location: Kentucky",';
		taVals = taVals + '"Location: Louisiana",';
		taVals = taVals + '"Location: Maine",';
		taVals = taVals + '"Location: Maryland",';
		taVals = taVals + '"Location: Massachusetts",';
		taVals = taVals + '"Location: Michigan",';
		taVals = taVals + '"Location: Minnesota",';
		taVals = taVals + '"Location: Mississippi",';
		taVals = taVals + '"Location: Missouri",';
		taVals = taVals + '"Location: Montana",';
		taVals = taVals + '"Location: Nebraska",';
		taVals = taVals + '"Location: Nevada",';
		taVals = taVals + '"Location: New Hampshire",';
		taVals = taVals + '"Location: New Jersey",';
		taVals = taVals + '"Location: New Mexico",';
		taVals = taVals + '"Location: North Carolina",';
		taVals = taVals + '"Location: North Dakota",';
		taVals = taVals + '"Location: Ohio",';
		taVals = taVals + '"Location: Oklahoma",';
		taVals = taVals + '"Location: Oregon",';
		taVals = taVals + '"Location: Pennsylvania",';
		taVals = taVals + '"Location: Rhode Island",';
		taVals = taVals + '"Location: South Carolina",';
		taVals = taVals + '"Location: South Dakota",';
		taVals = taVals + '"Location: Tennessee",';
		taVals = taVals + '"Location: Texas",';
		taVals = taVals + '"Location: Utah",';
		taVals = taVals + '"Location: Vermont",';
		taVals = taVals + '"Location: Virginia",';
		taVals = taVals + '"Location: Washington",';
		taVals = taVals + '"Location: West Virginia",';
		taVals = taVals + '"Location: Wisconsin",';
		taVals = taVals + '"Location: Wyoming",';
		taVals = taVals + '"Location: United Kingdom",';
		taVals = taVals + '"Location: Australia",';
		taVals = taVals + '"Location: Edinburgh, Scotland",';
		taVals = taVals + '"Location: New Zealand",';
		taVals = taVals + '"Location: Scotland"';

		//console.log('taVals = ' + taVals);
		return taVals;
	}

});

Template.opportunitiesList.events({
	'click .savebttn': function(e) {
		e.preventDefault();
		var selScriptId = $('#script-list-multi option:selected').val();
		var oppID = $('input[id=hdnOppID]').attr('value');
		Meteor.call('assignOpportunity', selScriptId, oppID);
		//now close the dialog box
		$('#modal-assign-script').modal("hide");

		return true;
	},
	'click .search-bttn': function(e) {
		e.preventDefault();
		var searchText = $('#search-bar').val();
		Router.go('searchBarOpportunities', {_id: searchText});;
	},
	'click .editable-click': function(e) {
		//e.preventDefault();
		//var oppNote = $('.input-large').val();
		//var noteIDs = $('input[name=hdnNoteIDs]').attr('value');
		//var noteIDs = e.currentTarget.id;

		//var notesAttributes = noteIDs + "-" + oppNote;
		//alert('.editable-click');

		//Meteor.call('submissionNotes', notesAttributes);
		return true;
	},
	'keyup #search': function(e, t) {
		e.preventDefault();
		debugger
		console.log('search value = ' +  t.find('#search').value);
		Router.go('searchBarOpportunities', {limit: this.limit()}, {query: "q=" + t.find('#search').value});

		//Router.current().search(t);

	},

});
