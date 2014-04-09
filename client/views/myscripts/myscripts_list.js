
Template.myscriptsList.helpers({
	myScriptsList: function(){

		//console.log("inside myscripts_list.js = " + MyScripts.find({userId: Meteor.userId()}).count());

		return MyScripts.find({userId: Meteor.userId()});
		
	},
	myScriptsOppWatchList: function(){
			//console.log("userid = " + Meteor.userId());

			console.log("oppwatchlist count = " + Opportunities.find({watchers: {userId: Meteor.userId()}}).count());
			return Opportunities.find({watchers: {userId: Meteor.userId()}});

	},
	getScriptList: function(){
		return MyScripts.find({userId: Meteor.userId()});
	},
	/*
	saveScriptID: function(myScriptID){

		Session.set('myScriptID', myScriptID);
		console.log('saveScriptID = ' + myScriptID);
	},*/
	settings: function () {
        //return { fields: ['title', 'type', 'details'] };
        return { 
        		fields: [
						    { key: 'opportunities', label: 'Assigned Opps', fn: function (opportunities) { 
						    		return new Handlebars.SafeString('<a href="'+opportunities._id+'">'+opportunities._id+'</a>'); }
						    },
						    { key: 'title', label: 'Ttile', fn: function (title, userId) { 
						    		return new Handlebars.SafeString('<a href="'+userId+'">'+title+'</a>'); } 
						    },
						    { key: 'type', label: 'Type' },
						    { key: 'details', label: 'Details' }
						] 
			};
    	
    }
	
});

Template.myscriptsList.events({
  'click .reactive-table tr': function (event) {
    // set the blog post we'll display details and news for
    var myscript = this;
    //Session.set('post', post);
    //alert('script title = ' + myscript.title);
    return true;
  },
  'click .savebttn': function(e) {
		e.preventDefault();
		var hddnOppScriptID = $('input[id=hdnOppScriptID]').attr('value');
		
		Meteor.call('deleteWatcherFromOpportunity', hddnOppScriptID);
		Meteor.call('deleteOpportunityFromScript', hddnOppScriptID);
		//now close the dialog box
		$('#modal-delete-opportunity').modal("hide");
		return true;
	},
	'click .savescriptbttn': function(e) {
		e.preventDefault();
		var selScriptId = $('#script-list-multi option:selected').val();
		var oppID = $('input[id=hdnOppID]').attr('value');
		Meteor.call('assignOpportunity', selScriptId, oppID);
		//now close the dialog box
		$('#modal-assign-script').modal("hide");
		return true;
	},
	'click .oppNotes': function(e) {
		//var noteIDs = e.currentTarget.id;
		 $('input[name=hdnNoteIDs]').val(e.currentTarget.id);
		//alert("noteIDs = " + noteIDs);

	},
	'click .editable-submit': function(e) {
		//e.preventDefault();
		var oppNote = $('.input-large').val();
		var noteIDs = $('input[name=hdnNoteIDs]').attr('value');
		//var noteIDs = e.currentTarget.id;
	
		var notesAttributes = noteIDs + "-" + oppNote;
		//alert('editable-submit click' + oppNote + "-" + noteIDs);

		Meteor.call('submissionNotes', notesAttributes);
		return true;
	}
});



//MyScripts = new Meteor.Collection('myscripts');

/*
Template.myscriptsList.myScriptsList = function() {
	console.log("inside myscripts_list.js");


	var scriptCount = MyScripts.find({userId: Meteor.userId()}).count();
		
		console.log("---count = " + scriptCount);
		return MyScripts.find({userId: Meteor.userId()});

}
*/