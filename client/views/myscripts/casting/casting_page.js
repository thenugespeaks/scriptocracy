
Template.myscriptCastingPage.rendered = function() {

	var divStr = '<span class="post-content" style="position: absolute; left: -525px; \
	top: -15px; max-width: 350px;"><h3><a href="">'+this.data.title+'</a>\
	<span class="script-category-small">'+this.data.type+'</span><span><a href="'+$('#hdnCastingRolePath').val()+'">By Roles</a></span></h3></span>' + this.find('.input-group').innerHTML;

	this.find('.input-group').innerHTML = divStr;

}

Template.myscriptCastingPage.helpers({
	getActorNameHeader: function(){

		 var actor = Actors.findOne({_id: Session.get('actorDetailId')});
		 var strActor = actor.FirstName + ' ' + actor.LastName + ' (' + actor.Gender + ')';

		 if(actor.ownerId == Meteor.userId()){
			 strActor = strActor + '<a href="#actor-edit-link" class="actor-edit-link"> | Edit</a>';
		 }
			return strActor;
	},
	myCollection: function () {

			var myScr = MyScripts.find({_id: this._id}).fetch();

			MyScriptActors = new Mongo.Collection(null);

			MyScripts.find(
		  {
				_id: this._id
		  },
			{
				'actors': 1
			}
		).forEach(function(obj){

				console.log(obj.actors.length);

				for (i=0; i< obj.actors.length; i++){

					//returns one array element
					var myActors = Actors.find({_id: obj.actors[i].actorID}).fetch();

					if (myActors.length > 0) {

					MyScriptActors.insert(
						{
							'title': obj.title,
							'type': obj.type,
							'userId': obj.userId,
							'actorStatus': obj.actors[i].actorStatus,
							'actorID': obj.actors[i].actorID,
							'actorNote': obj.actors[i].notes,
							'actorFirstName': myActors[0].FirstName,
							'actorLastName': myActors[0].LastName,
							'actorProfilePicture': myActors[0].profile.image,
							'actorDateStarted': myActors[0].dateStarted,
							'assignedRoles': obj.actors[i].roles,
							'scriptID': obj._id

						}
					)
				}

				}


		});


		return MyScriptActors.find();

    },
	myScript: function(scriptID){

		//console.log("inside myscripts_list.js = " + MyScripts.find({userId: Meteor.userId()}).count());

		return MyScripts.findOne({userId: Meteor.userId(), _id: scriptID});

	},
	myScriptsActorWatchList: function(){
			//console.log("userid = " + Meteor.userId());

			console.log("actorswatchlist count = " + Actors.find({watchers: {userId: Meteor.userId()}}).count());
			return Actors.find({watchers: {userId: Meteor.userId()}});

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
							  { key: '_id', label: 'X', sortable: false, fn: function(actorID, obj) {

									return new Handlebars.SafeString('<a data-toggle="modal" href="#modal-delete-opportunity" class="delete-opportunity-link"\
									 style="line-height: 8px;" \
										id="'+obj.actorID+'-'+obj.scriptID+'"><button class="close">&times;</button></a>');
									}
								},
						    { key: 'actorStatus', label: 'Status', cellClass: 'col-md-4', fn: function(val, obj) {

									//var strStatus = Meteor.call('StyleStatus' obj);
									var strStatus = StyleCastingStatus(obj);
									return new Handlebars.SafeString(strStatus);
								}},
						   /* { key: 'title', label: 'Title', fn: function (title, userId) {
						    		return new Handlebars.SafeString('<a href="'+userId+'">'+title+'</a>'); }
						    },*/
								{ key: 'actorFirstName', label: 'First', fn: function(val, obj) {
									return new Handlebars.SafeString(obj.actorFirstName);
								} },
								{ key: 'actorLastName', label: 'Last', fn: function(val, obj) {
									return new Handlebars.SafeString(obj.actorLastName);
								} },
								{ key: 'actorProfilePicture', label: 'Picture', fn: function(val, obj) {
									return new Handlebars.SafeString('<a data-toggle="modal" href="#modal-actor-detail" class="actor-detail-link2" id="'+ obj.actorID+'" role="button"><img id="profile-picture" class="cover square-actor" name="profile-picture" src="'+obj.actorProfilePicture+'"></a>');
								} },
								{ key: 'assignedRoles', label: 'Roles', fn: function(val, obj) {

									var arrAssignedRoles = obj.assignedRoles.split(','); //"NanJy45nirLdio8wm,tXFCumBuCeEXRPBZ2"
									var arrRoles = MyScripts.find({'roles._id': { $in: arrAssignedRoles}}).fetch();
									var strRoles = '';
									var thisActorRoleId;
									var allRolesCursor;
									var currentActorId = obj.ActorID;

									//loop through all actor's assigned roles
									for (i=0; i< arrAssignedRoles.length; i++){
										//allRoles = arrRoles[0].roles[i]._id;
										thisActorRoleId = arrAssignedRoles[i]; //"NanJy45nirLdio8wm,tXFCumBuCeEXRPBZ2"
										//find a match for each role in script
										for (ii=0; ii< arrRoles[0].roles.length; ii++){
											allRolesCursor = arrRoles[0].roles[ii]._id;
											if(allRolesCursor == thisActorRoleId) {
												strRoles = strRoles + arrRoles[0].roles[ii].character + ', ';
											}
										}
										//now that we have an actor match, loop through this actors assigned roles and grab the names
										thisActorRoleId = '';
										allRoles = '';
									}
									return new Handlebars.SafeString(strRoles);
								} },
								{ key: 'actorNote', label: 'Notes', fn: function(actorID, obj) {
									if (obj.actorNote.length > 0){
										return new Handlebars.SafeString('<a href="#" id="oppNotes-'+obj.actorID +'-'+obj.scriptID+'" data-type="textarea" class="oppNotes" name="oppNotes" data-pk="1"><i class="glyphicon glyphicon-list-alt"></i></a><input type="hidden" name="oppNotes-'+obj.actorID +'-'+obj.scriptID+'-hdn" value="'+obj.actorNote+'"/>');
									} else {
										return new Handlebars.SafeString('<a href="#" id="oppNotes-'+obj.actorID +'-'+obj.scriptID+'" data-type="textarea" class="oppNotes" name="oppNotes" data-pk="1"><i class="glyphicon glyphicon-plus"></i></a><input type="hidden" name="oppNotes-'+obj.actorID +'-'+obj.scriptID+'-hdn" value="'+obj.actorNote+'"/>');

									}


								} }
						]
			};

			//center all images within the grid
			var imgH = $("#profile-picture").height();
	    var imgW = $("#profile-picture").width();
	    if(imgW > imgH) {
	        $(".container img").css("height", "100%");
	        var conWidth = $(".container").width();
	        var imgWidth = $(".container img").width();
	        var gap = (imgWidth - conWidth)/2;
	        $(".container img").css("margin-left", -gap);
	    } else {
	        $(".container img").css("width", "100%");
	        var conHeight = $(".container").height();
	        var imgHeight = $(".container img").height();
	        var gap = (imgHeight - conHeight)/2;
	        $(".container img").css("margin-top", -gap);
				}

    }

});

Template.myscriptCastingPage.events({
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
		var noteIDs = e.currentTarget.id;
		var oppNoteMsg =  $('input[name='+noteIDs+'-hdn]').attr('value');
		$('input[name=hdnOppNoteIDs]').val(noteIDs);

		//alert('noteIDs = ' + noteIDs);
		//alert('oppNote = ' + oppNoteMsg);

		$('#modal-oppNote-msg').val(oppNoteMsg);

		$('#modal-opp-note').modal("show");

		return true;
	},
	'click .oppNote-submit': function(e) {
		//e.preventDefault();

		var oppNote = $('#modal-oppNote-msg').val();
		var noteIDs = $('input[name=hdnOppNoteIDs]').attr('value');
		//alert('noteIDs = ' + noteIDs);
		//alert('oppNote = ' + oppNote);

		var notesAttributes = noteIDs + "-" + oppNote;

		Meteor.call('submissionNotes', notesAttributes);
		$('#modal-opp-note').modal("hide");
		return true;
	},
	'click .statusID': function(e) {
		e.preventDefault();
		//console.log("statusID click val " + e.currentTarget.text);
		Meteor.call('changeCastingStatus', e.currentTarget.id, e.currentTarget.text);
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
	},
	'click .actor-edit-link': function(e) {
		e.preventDefault();
		$('#modal-actor-detail').modal("hide");
		$('.modal-backdrop').remove();
		Router.go('actorsEdit', {_id: Session.get('actorDetailId')});
	},
	'click .actor-detail-link': function(e) {
		e.preventDefault();

		console.log("actor-detail-link id" + this._id);
		Session.set('actorDetailId', this._id);
		//$('input[id=hdnActorID]').val(this._id);
		return true;
	},
	'click .actor-detail-link2': function(e) {
		e.preventDefault();

		console.log("actor-detail-link id" +  e.currentTarget.id);
		Session.set('actorDetailId',  e.currentTarget.id);
		//$('input[id=hdnActorID]').val(this._id);
		return true;
	}
});
