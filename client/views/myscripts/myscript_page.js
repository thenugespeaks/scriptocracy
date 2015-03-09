Template.myscriptPage.helpers({

	myCollection: function () {

			var myScr = MyScripts.find({_id: this._id}).fetch();


			MyScriptOpps = new Mongo.Collection(null);

			MyScripts.find(
		  {
				_id: this._id
		  },
			{
				'opportunities': 1
			}
		).forEach(function(obj){

				console.log(obj.opportunities.length);



				for (i=0; i< obj.opportunities.length; i++){

					//returns one array element
					var myOpps = Opportunities.find({_id: obj.opportunities[i].oppID}).fetch();


					MyScriptOpps.insert(
						{
							'title': obj.title,
							'type': obj.type,
							'userId': obj.userId,
							'oppStatus': obj.opportunities[i].oppStatus,
							'oppID': obj.opportunities[i].oppID,
							'oppNote': obj.opportunities[i].notes,
							'oppTitle': myOpps[0].title,
							'oppDeadline': myOpps[0].deadline,
							'oppCategory': myOpps[0].category,
							'oppDateStarted': myOpps[0].dateStarted

						}
					)

				}


		});


		return MyScriptOpps.find().fetch();

    },
	myScript: function(scriptID){

		//console.log("inside myscripts_list.js = " + MyScripts.find({userId: Meteor.userId()}).count());

		return MyScripts.findOne({userId: Meteor.userId(), _id: scriptID});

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
						    { key: 'oppStatus', label: 'Status'},
						    { key: 'title', label: 'Title', fn: function (title, userId) {
						    		return new Handlebars.SafeString('<a href="'+userId+'">'+title+'</a>'); }
						    },
								{ key: 'oppTitle', label: 'Opportunity', fn: function(oppTitle, dateStarted) {
									return new Handlebars.SafeString(oppTitle + '<br><span class="deadline-small">submitted '+moment(dateStarted).startOf('day').fromNow() +'</span>');

										return oppTitle
								} },
						    { key: 'oppDeadline', label: 'Deadline', fn: function(oppDeadline) {
										return new Handlebars.SafeString(moment(oppDeadline).startOf('day').fromNow() +'<br><span class="deadline-small">'+moment(oppDeadline).format('MM/DD/YYYY')+'</span>');

								} },
						    { key: 'oppNote', label: 'Notes' }
						]
			};

    }

});

Template.myscriptPage.events({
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
