
Template.myscriptCastingByRolesPage.rendered = function() {

	var divStr = '<span class="post-content" style="position: absolute; left: -525px; \
	top: -15px; max-width: 350px;"><h3><a href="">'+this.data.title+'</a>\
	<span class="script-category-small">'+this.data.type+'</span></h3></span>' + this.find('.input-group').innerHTML;

	this.find('.input-group').innerHTML = divStr;
}

Template.myscriptCastingByRolesPage.helpers({
	initToolTips: function(){
		Meteor.defer(function() {
			$('[data-toggle="tooltip"]').tooltip();
		});
	},
	isEmpty: function (str) {
		return (!str || 0 === str.length);
	},
	isNoCampaignSelected: function (id) {
		if (id == null){
			return true;
		} else return false;
	},
	getScriptTtile: function(scriptID){

		var scriptTitle =  MyScripts.findOne({userId: Meteor.userId(), _id: scriptID});
		return scriptTitle.title;

	},
	getActorDetailNameHeader: function(){
		 var actor = Actors.findOne({_id: Session.get('actorDetailId')});
		 var strActor = '';

		 if (Session.get('actorDetailId') != undefined){
			strActor = actor.FirstName + ' ' + actor.LastName + ' ';

			if(actor.ownerId == Meteor.userId()){
   			 strActor = strActor + '<a data-toggle="modal" href="#modal-actor-edit" class="actor-edit-link-index-pg"> <span class="glyphicon glyphicon-edit" style="color: grey;"> </span></a>';
   		 }
		}
			return strActor;
	},
	getScriptRolesExist: function () {
		var myScriptRolesCount = ScriptRoles.find({scriptID: this._id}).count();
		if(myScriptRolesCount > 0){
			return true;
		} else {
			return false;
		}
	},
	getScriptRoles: function () {
		return myScriptRoles = ScriptRoles.find({scriptID: this._id});
	},
	getActorRoles: function (roleID, scriptID) {
		//Meteor.subscribe('actorRoles');
		var limit = -1;

		if (Session.get('actorLimit') != 'null'){
			limit = Session.get('actorLimit');
		} else {
			limit = $('#sel-top-actors').val();
		}

		if (parseInt(limit) < 1){
			return ActorRoles.find({roleID: roleID, scriptID: scriptID},{sort: { rank: 1}});
		} else {
			return ActorRoles.find({roleID: roleID, scriptID: scriptID}, {sort: { rank: 1}, limit: parseInt(limit)});
		}
	},
	getActorDiv: function (actorID, scriptID, roleID) {
		var colActors = Actors.findOne({_id: actorID});
		var strActorProfilePic = colActors.profile.image;
		var strActors = '<li id="'+scriptID+'~'+actorID+'~'+roleID+'"><div class="img-wrap"><button class="close" id="'+scriptID+'~'+actorID+'~'+roleID+'">&times;</button><a data-toggle="modal" href="#modal-actor-detail" class="actor-detail-link2" id="'+actorID+'" role="button"><img id="profile-picture" draggable="true" ondragstart="drag(event)" data-toggle="tooltip" data-placement="right" title="'+colActors.FirstName + ' ' + colActors.LastName + '" data-id="'+scriptID+'~'+actorID+'~'+roleID+'" class="cover square-actor" name="profile-picture" src="'+strActorProfilePic+'"></a></div></li>';

		return strActors;
	},
	getCampaignList: function () {
		return MyScripts.find({userId: Meteor.userId()}, {sort: {isCampaign: 1, title: 1}});
	},
	myScript: function(scriptID){
		return MyScripts.findOne({userId: Meteor.userId(), _id: scriptID});
	},
	myScriptsActorWatchList: function(){
			console.log("actorswatchlist count = " + Actors.find({watchers: {userId: Meteor.userId()}}).count());
			return Actors.find({watchers: {userId: Meteor.userId()}});
	},
	getScriptList: function(){
		return MyScripts.find({userId: Meteor.userId()});
	}
});

Template.myscriptCastingByRolesPage.events({
  'click .reactive-table tr': function (event) {
    // set the blog post we'll display details and news for
    var myscript = this;
    //Session.set('post', post);
    //alert('script title = ' + myscript.title);
    return true;
  },
  'click .toggleWatchlist': function(e) {
	  console.log("toggling Watchlist display");

	  var currTabElem = document.getElementById('myScript-reactive-table-container');
	  var btnText = $('#toggleWatchlist').text();
	  if (btnText == 'Hide Watchlist') {
		  $('#watchlist-container').hide();
		  $('#toggleWatchlist').text('Show Watchlist');
		  //resize reactive table
   	    currTabElem.setAttribute("class", "col-md-12");
   	    currTabElem.setAttribute("className", "col-md-12");
	  } else {
		  $('#watchlist-container').show();
		  $('#toggleWatchlist').text('Hide Watchlist');
		  //resize reactive table
   	    currTabElem.setAttribute("class", "col-md-9");
   	    currTabElem.setAttribute("className", "col-md-9");
	  }

	  return true;
  },
  'click .showWatchlist': function(e) {

	  var currTabElem = document.getElementById('myScript-reactive-table-container');

	  $('#watchlist-container').show();
	  $('#toggleDisplayWatchlist').text("Hide Watchlist");
	  $('#showWatchlist').hide();
	  $('#hideWatchlist').show();
	  //resize reactive table
	   currTabElem.setAttribute("class", "col-md-9");
	   currTabElem.setAttribute("className", "col-md-9");

	  return true;
  },
  'click .btnAutoCast': function(e) {
	  var scriptID = this._id;
	  ScriptRoles.find({scriptID: scriptID}
	  ).forEach(function(obj){
		  //dynamically build criteria
		  var qry = {};
		  if (obj.gender != '' && obj.gender != null && obj.gender != 'undefined'){
                  qry.Gender = obj.gender;
          }
		  if (obj.ethnicity != '' && obj.ethnicity != null && obj.ethnicity != 'undefined'){
                  qry.EthnicRegion = {$in: obj.ethnicity};
          }
		  if (obj.ageMin != '' && obj.ageMin != null && obj.ageMin != 'undefined'){
                  qry.AgeRangeMin = {$gte: obj.ageMin};
          }
          if (obj.ageMax != '' && obj.ageMax != null && obj.ageMax != 'undefined'){
                  qry.AgeRangeMax = {$lte: obj.ageMax};
          }

		  	Actors.find(qry
			).forEach(function(actors){
				Meteor.call('assignActor', scriptID, actors._id, obj._id);
			});

	  });

  },
  'click .share-campaign': function (e) {
	 e.preventDefault();
	  var roleID = $("[name='share-campaign']").attr('id');
	  Session.set('shareCampaignRoleId', roleID);
  },
  'change #sel-campaign-script': function (e) {
  	var selJumpToCampaign = $('#sel-campaign-script').val();
	Router.go('myscriptCastingByRolesPage', {_id: selJumpToCampaign});
  },
  'change #sel-top-actors': function (e) {
  	Session.set('actorLimit', $('#sel-top-actors').val());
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
	'click .close': function(e) {
		var scriptActorRoleID = e.currentTarget.id;
		Meteor.call('deleteActorFromRole', scriptActorRoleID);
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
	'click .delete-role': function (e) {
		e.preventDefault();
		var roleID = this._id;

		Meteor.call('deleteRole', this._id,
		 function(error) {
			if (error) {
				//display the error to the user
                MeteorisFlash.set('danger', error.message);
				throw Error(error.reason);
			} else {
                MeteorisFlash.set('success', 'Role deleted');
			}
		});


	},
	'click .btnCampaign': function (e) {
		$('#modal-new-campaign').modal('show')
	},
	'click .btnAddRole': function (e) {
		$('#modal-role-submit').modal('show')
	},
	'click .modal-role-edit': function (e) {
		e.preventDefault();
		Session.set('selectedRoleID', this._id);
	},
	'submit form': function (e) {
		e.preventDefault();

		var invitationProperties = {
			scriptRoleID: this._id,
	        Email: $(e.target).find('[name=txtInviteUsers]').val(),
	        inviteForCollaboration: $('#inviteForCollaboration').is(':checked'),
			copyMe: $('#copyMe').is(':checked'),
	        invitationHost: Meteor.userId()
	    }

	        //function call to collections/usersettings.js
	        Meteor.call('shareCampaign', invitationProperties,
	        function(error, id) {
	          if (error) {
	            //display error to user
	            MeteorisFlash.set('danger', error.message);
	            throwError(error.reason);
	            }
	            else {
	              MeteorisFlash.set('success', 'Your campaign has been shared.');
	            }
	          });

			  $('#modal-share-campaign').modal("hide");
	          return true;
	},
	// 'click .oppNotes': function(e) {
	// 	var noteIDs = e.currentTarget.id;
	// 	var oppNoteMsg =  $('input[name='+noteIDs+'-hdn]').attr('value');
	// 	$('input[name=hdnOppNoteIDs]').val(noteIDs);
	//
	// 	//alert('noteIDs = ' + noteIDs);
	// 	//alert('oppNote = ' + oppNoteMsg);
	//
	// 	$('#modal-oppNote-msg').val(oppNoteMsg);
	//
	// 	$('#modal-opp-note').modal("show");
	//
	// 	return true;
	// },
	// 'click .oppNote-submit': function(e) {
	// 	//e.preventDefault();
	//
	// 	var oppNote = $('#modal-oppNote-msg').val();
	// 	var noteIDs = $('input[name=hdnOppNoteIDs]').attr('value');
	// 	//alert('noteIDs = ' + noteIDs);
	// 	//alert('oppNote = ' + oppNote);
	//
	// 	var notesAttributes = noteIDs + "-" + oppNote;
	//
	// 	Meteor.call('submissionNotes', notesAttributes);
	// 	$('#modal-opp-note').modal("hide");
	// 	return true;
	// },
	'click .statusID': function(e) {
		e.preventDefault();
		//console.log("statusID click val " + e.currentTarget.text);
		Meteor.call('changeCastingStatus', e.currentTarget.id, e.currentTarget.text);
		return true;

	},
	// 'click .delete-opportunity-link': function(e) {
	// 	e.preventDefault();
	// 	//console.log("delete-opportunity-link click id = " + e.currentTarget.id);
	//
	// 	$('input[id=hdnOppScriptID]').val(e.currentTarget.id);
	//
	// 	var params = e.currentTarget.id.split('-');
	// 	var oppID = params[0];
	// 	var myScriptId = params[1];
	//
	// 	//console.log("oppID = " + oppID + " | scriptID = " + myScriptId);
	//
	// 	var opp = Opportunities.findOne({_id: oppID});
	// 	var myScript = MyScripts.findOne({_id: myScriptId});
	//
	// 	//console.log('Delete ' + opp.title + ' from ' + myScript.title + '?');
	//
	// 	$('#modal-message').html('<b>' + opp.title + '</b> from <b>' + myScript.title + '?</b>');
	// 	return true;
	//
	// },
	// 'click .deletebttn': function(e) {
	//
	// 	e.preventDefault();
	//
	// 	var hddnOppScript = $('input[id=hdnOppScriptID]').val();
	//
	// 	Meteor.call('deleteOpportunityFromScript', hddnOppScript);
	// 	//now close the dialog box
	// 	$('#modal-delete-opportunity').modal("hide");
	//
	// 	return true;
	// },
	'click .actor-edit-link-index-pg': function(e) {
		$('#modal-actor-detail').modal("hide");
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
