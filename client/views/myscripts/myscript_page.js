
Template.myscriptPage.rendered = function() {

	var divStr = '<span class="post-content" style="position: absolute; left: -525px; \
	top: -15px; max-width: 350px;"><h3><a href="">'+this.data.title+'</a>\
	<span class="script-category-small">'+this.data.type+'</span></h3></span>' + this.find('.input-group').innerHTML;

	this.find('.input-group').innerHTML = divStr;

}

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

					if (myOpps.length > 0) {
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
							'oppDateStarted': myOpps[0].dateStarted,
							'scriptID': obj._id

						}
					)
				}

				}


		});


		return MyScriptOpps.find();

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
					showFilter: true,
        		fields: [
							  { key: '_id', label: 'X', sortable: false, fn: function(oppID, obj) {

									return new Handlebars.SafeString('<a data-toggle="modal" href="#modal-delete-opportunity" class="delete-opportunity-link"\
									 style="line-height: 8px;" \
										id="'+obj.oppID+'-'+obj.scriptID+'"><button class="close">&times;</button></a>');
									}
								},
						    { key: 'oppStatus', label: 'Status', cellClass: 'col-md-4', fn: function(val, obj) {

									//var strStatus = Meteor.call('StyleStatus' obj);
									var strStatus = StyleStatus(obj);
									return new Handlebars.SafeString(strStatus);
								}},
						   /* { key: 'title', label: 'Title', fn: function (title, userId) {
						    		return new Handlebars.SafeString('<a href="'+userId+'">'+title+'</a>'); }
						    },*/
								{ key: 'oppTitle', label: 'Opportunity', fn: function(val, obj) {
									return new Handlebars.SafeString(obj.oppTitle + '<br><span class="deadline-small">submitted '+moment(obj.dateStarted).startOf('day').fromNow() +'</span>');

										//return oppTitle
								} },
						    { key: 'oppDeadline', label: 'Deadline', fn: function(oppDeadline) {
										return new Handlebars.SafeString('<span>'+moment(oppDeadline).format('MM/DD/YYYY')+'</span><br><span class="deadline-small">'+ moment(oppDeadline).startOf('day').fromNow()+'</span>');

								} },
						    { key: 'oppNote', label: 'Notes', fn: function(val, obj){

									var oppNote = '<a href="#" id="oppNotes-'+obj.oppID+'-'+obj.scriptID+'" data-type="textarea" \
								  class="oppNotes" name="oppNotes" data-pk="1">'+obj.oppNote+'</a>\
								    <script>\
								      $.fn.editable.defaults.mode = "inline";\
								        $("#oppNotes-'+obj.oppID+'-'+obj.scriptID+'").editable({\
								            url: "/post",\
								            title: "Enter comments",\
								            rows: 10\
								        });\
								    </script>';
									return new Handlebars.SafeString(oppNote);
								} }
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
		var selScriptId = $('#script-list-multi option:selected').val();
		var oppID = $('input[id=hdnOppID]').attr('value');
		Meteor.call('assignOpportunity', selScriptId, oppID);
		//now close the dialog box
		$('#modal-assign-script').modal("hide");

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
	},
	'click .statusID': function(e) {
		e.preventDefault();
		//console.log("statusID click val " + e.currentTarget.text);
		Meteor.call('changeStatus', e.currentTarget.id, e.currentTarget.text);
		return true;

	},
	'click .delete-opportunity-link': function(e) {
		e.preventDefault();
		//console.log("delete-opportunity-link click id = " + e.currentTarget.id);

		$('input[id=hdnOppScriptID]').val(e.currentTarget.id);

		var params = e.currentTarget.id.split('-');
		var oppID = params[0];
		var myScriptId = params[1];

		//console.log("oppID = " + oppID + " | scriptID = " + myScriptId);

		var opp = Opportunities.findOne({_id: oppID});
		var myScript = MyScripts.findOne({_id: myScriptId});

		//console.log('Delete ' + opp.title + ' from ' + myScript.title + '?');

		$('#modal-message').html('<b>' + opp.title + '</b> from <b>' + myScript.title + '?</b>');
		return true;

	},
	'click .deletebttn': function(e) {

		e.preventDefault();

		var hddnOppScript = $('input[id=hdnOppScriptID]').val();

		Meteor.call('deleteOpportunityFromScript', hddnOppScript);
		//now close the dialog box
		$('#modal-delete-opportunity').modal("hide");

		return true;
	}
});
