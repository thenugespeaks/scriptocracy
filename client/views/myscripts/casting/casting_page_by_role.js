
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
		Meteor.subscribe('actorRoles');
		return myActorRoles = ActorRoles.find({roleID: roleID, scriptID: scriptID},{sort: { rank: 1}});
	},
	getActorDiv: function (actorID, scriptID, roleID) {
		//get actor
		console.log("inside getActor()");

		var colActors = Actors.findOne({_id: actorID});
		var strActorProfilePic = colActors.profile.image;
		var strActors = '<li id="'+scriptID+'~'+actorID+'~'+roleID+'"><div class="img-wrap"><button class="close" id="'+scriptID+'~'+actorID+'~'+roleID+'">&times;</button><a data-toggle="modal" href="#modal-actor-detail" class="actor-detail-link2" id="'+actorID+'" role="button"><img id="profile-picture" draggable="true" ondragstart="drag(event)" data-toggle="tooltip" data-placement="right" title="'+colActors.FirstName + ' ' + colActors.LastName + '" data-id="'+scriptID+'~'+actorID+'~'+roleID+'" class="cover square-actor" name="profile-picture" src="'+strActorProfilePic+'"></a></div></li>';

		return strActors;
	},
	createRolesView: function () {

		// 1. get script
		// 2. get all roles of script
		// 3. get all actors assigned to roles
		var divStr = '';
		var myScrTitle = MyScripts.findOne({_id: this._id}).title;
		var myScriptRoles = new Mongo.Collection(null);

		myScriptRoles.find(
		{
			scriptID: this._id

		}).forEach(function(obj){

				for (i=0; i< obj.length; i++){

					//returns one array element
					//var myActors = Actors.find({_id: obj.actors[i].actorID}).fetch();
					divStr = divStr + '<div class="grid-inline grid-1-6 well"><h3>'+obj.roles[i].character+'<h3><h5>('+obj.roles[i].gender+') ' +obj.roles[i].ageRange+'</h5></div>';
					MyScriptActors.insert(
						{
							'title': obj.title,
							'type': obj.type,
							'userId': obj.userId,
							'scriptID': obj._id,
							'character': obj.roles[i].character,
							'ageRange': obj.roles[i].ageRange,
							'gender': obj.roles[i].gender,
							'roleID': obj.roles[i]._id
						}
					)

					var currRoleId = obj.roles[i]._id;
					//get all assigned actors
					var arrAssignedActors = MyScripts.find({_id: obj._id},{actors: 1}).fetch();
					var strActorId = '';
					var strActorProfilePic = '';
					var strActors = '';

					//loop through all actor's assigned roles
					for (i=0; i< arrAssignedActors[0].actors.length; i++){
						strActorId = arrAssignedActors[0].actors[i].actorID;

						var arrActorRoles = arrAssignedActors[0].actors[i].roles.split(',');
						for (ii=0; ii< arrActorRoles.length; ii++){

						if (arrActorRoles[ii] == currRoleId){
							//get actor
							var colActors = Actors.findOne({_id: strActorId});
							strActorProfilePic = colActors.profile.image;
							strActors = strActors + '<div class="img-wrap"><button class="close" id="'+obj.scriptID+'~'+strActorId+'~'+currRoleId+'">&times;</button><a data-toggle="modal" href="#modal-actor-detail" class="actor-detail-link2" id="'+ strActorId+'" role="button"><img id="profile-picture" data-id="'+obj.scriptID+'~'+strActorId+'~'+currRoleId+'" class="cover square-actor" name="profile-picture" src="'+strActorProfilePic+'"></a></div>';

						}
					}

					}
					divStr + strActors;

				}
		});

		return new Handlebars.SafeString(divStr);
		},
	myCollection: function () {

		var myScr = MyScripts.find({_id: this._id}).fetch();

		MyScriptActors = new Mongo.Collection(null);

		MyScripts.find(
		{
			_id: this._id
		},
		{
			'roles': 1
		}
	).forEach(function(obj){

			for (i=0; i< obj.roles.length; i++){

				//returns one array element
				//var myActors = Actors.find({_id: obj.actors[i].actorID}).fetch();

				MyScriptActors.insert(
					{
						'title': obj.title,
						'type': obj.type,
						'userId': obj.userId,
						'scriptID': obj._id,
						'character': obj.roles[i].character,
						'ageRange': obj.roles[i].ageRange,
						'gender': obj.roles[i].gender,
						'roleID': obj.roles[i]._id
					}
				)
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
										id="'+obj.scriptID+'"><button class="close">&times;</button></a>');
									}
								},
								{ key: 'character', label: 'Role', fn: function(val, obj) {
									return new Handlebars.SafeString(obj.character);
								} },
								{ key: 'gender', label: 'Gender', fn: function(val, obj) {
									return new Handlebars.SafeString(obj.gender);
								} },
								{ key: 'ageRange', label: 'Age Range', fn: function(val, obj) {
									return new Handlebars.SafeString(obj.ageRange);
								} },
								{ key: 'assignedActors', label: 'Assigned Actors', fn: function(val, obj) {

									var currRoleId = obj.roleID;
									//get all assigned actors
									var arrAssignedActors = MyScripts.find({_id: 'McML3eoSnpSYWX93r'},{actors: 1}).fetch();
									var strActorId = '';
									var strActorProfilePic = '';
									var strActors = '';

									//loop through all actor's assigned roles
									for (i=0; i< arrAssignedActors[0].actors.length; i++){
										strActorId = arrAssignedActors[0].actors[i].actorID;

										var arrActorRoles = arrAssignedActors[0].actors[i].roles.split(',');
										for (ii=0; ii< arrActorRoles.length; ii++){

										if (arrActorRoles[ii] == currRoleId){
											//get actor
											var colActors = Actors.findOne({_id: strActorId});
											strActorProfilePic = colActors.profile.image;
											strActors = strActors + '<div class="img-wrap"><button class="close" id="'+obj.scriptID+'~'+strActorId+'~'+currRoleId+'">&times;</button><a data-toggle="modal" href="#modal-actor-detail" class="actor-detail-link2" id="'+ strActorId+'" role="button"><img id="profile-picture" data-id="'+obj.scriptID+'~'+strActorId+'~'+currRoleId+'" class="cover square-actor" name="profile-picture" src="'+strActorProfilePic+'"></a></div>';

										}
									}

									}
									return new Handlebars.SafeString(strActors);
								} }
								/*,
								{ key: 'actorNote', label: 'Notes', fn: function(actorID, obj) {
									if (obj.actorNote.length > 0){
										return new Handlebars.SafeString('<a href="#" id="oppNotes-'+'-'+obj.scriptID+'" data-type="textarea" class="oppNotes" name="oppNotes" data-pk="1"><i class="glyphicon glyphicon-list-alt"></i></a><input type="hidden" name="oppNotes-'+'-'+obj.scriptID+'-hdn" value="'+obj.actorNote+'"/>');
									} else {
										return new Handlebars.SafeString('<a href="#" id="oppNotes-'+'-'+obj.scriptID+'" data-type="textarea" class="oppNotes" name="oppNotes" data-pk="1"><i class="glyphicon glyphicon-plus"></i></a><input type="hidden" name="oppNotes-' +'-'+obj.scriptID+'-hdn" value="'+obj.actorNote+'"/>');

									}


								} }*/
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
	  debugger;
	  var scriptID = this._id;
	  ScriptRoles.find({scriptID: scriptID}
	  ).forEach(function(obj){
		  	Actors.find({Gender: obj.gender}
			).forEach(function(actors){
				Meteor.call('assignActor', scriptID, actors._id, obj._id);
			});

	  });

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
