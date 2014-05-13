Template.opportunitiesList.helpers({
	opportunitiesWithRank: function(category){
		this.opportunities.rewind();
		console.log("category = " + category);
		return this.opportunities.map(function(opportunities, index, cursor) {
			opportunities._rank = index;
			return opportunities;
		});
	},
	hasMoreOportunities: function() {
		this.opportunities.rewind();
		return Router.current().limit() == this.opportunities.fetch().length;
	},
	oppListOppWatchList: function(){
			//alert("userid = " + Meteor.userId());
			return Opportunities.find({watchers: {userId: Meteor.userId()}});

	},
	oppSearch: function(filterParm){
			//alert("userid = " + Meteor.userId());
			return Opportunities.find({category: filterParm});

	},
	getScriptList: function(){
		return MyScripts.find({userId: Meteor.userId()});
	},
	getTrendingOpps: function() {
		//return Opportunities.find({deadline: {"$gt": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]]});
		//return Opportunities.find({deadline: {"$gte": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
		return Opportunities.find({ $and: [{ deadline: {$gte: new Date()}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}] }, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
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
	}

});
