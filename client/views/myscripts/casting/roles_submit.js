
Template.rolesSubmit.helpers({

	getScriptList: function(){
    //console.log("getScriptList for user " + Meteor.userId());
    //console.log("getScriptList count " + MyScripts.find({userId: Meteor.userId()}).count());
	return MyScripts.find({userId: Meteor.userId()}, {title: 1},{ sort: ['title','asc']});
  },
  hasRoles: function() {
  	var roleCount = ScriptRoles.find({scriptID: Session.get('selectedScriptId')}).count();
	if (roleCount > 0){
		return true;
	} else return false;
  },
  initToolTips: function(){
	  Meteor.defer(function() {
		  $('[data-toggle="tooltip"]').tooltip();
	  });
  },
	getCurrentRoles: function(){

		var scriptId = Session.get('selectedScriptId');
		return ScriptRoles.find({scriptID: scriptId});
	},
	getScriptTitle: function(){
		var scriptId = Session.get('selectedScriptId');
		var mySelScript = MyScripts.findOne({_id: scriptId});
		return mySelScript.title;
	},
	preselectScript: function () {
		Meteor.defer(function() {
			$("#script-project").val(Session.get("selectedScriptId"));

			});
	}

});

Template.rolesSubmit.events({
	'change select': function(e) {

		var scriptId = $( "#script-project" ).val();
		Session.set('selectedScriptId', scriptId);

	},
	'click .delete-role': function(e) {
		var scriptRoleID = e.currentTarget.id;
		Meteor.call('deleteScriptRole', scriptRoleID);
		return true;
	},
	'keypress .edit-role': function (e) {
		if (event.which == 13 || event.keyCode == 13){
			e.preventDefault();
			var arrRoleId = $(e.target).attr('id').split('-');
			var roleId = arrRoleId[1];
			var fieldName = $(e.target).attr('name');
			var targetValue = $(e.target).find('[id='+roleId+']').context.innerText;
			var characterVal = '';
			var descVal = '';

			if (fieldName == 'character'){
				//update char
				characterVal = targetValue;
				descVal = $('#desc-'+roleId)[0].innerText
			} else if( fieldName == 'description'){
				//update desc
				descVal = targetValue;
				characterVal = $('#character-'+roleId)[0].innerText
			}

			$(e.target).blur();

			//update role details
			var roleDetails = {
				character:  characterVal,
				description: descVal
			};

			Meteor.call('updateRoleDetails', roleId, roleDetails,
				function(error, id) {
					if (error) {
						//display error to user
						MeteorisFlash.set('danger', error.message);
						throwError(error.reason);
					}
					else {
						MeteorisFlash.set('success', 'Role updated');
					}
				});

		}
	},
	'submit form': function(e) {
		e.preventDefault();

		var scriptId = $(e.target).find('[name=script-project]').val();

		var objRole = {
			scriptID: scriptId,
			character: $(e.target).find('[name=Character]').val(),
			gender: $(e.target).find('[name=Gender]').val(),
			ageRange: $(e.target).find('[name=AgeRange]').val(),
			description: $(e.target).find('[name=message]').val()
		}
		//Console.log("opp submit id = " + id);

		//function call to collections/scriptRoles.js
		Meteor.call('addScriptRole', objRole,
			function(error, id) {
				if (error) {
					//display error to user
					throwError(error.reason);

					if (error.error === 302)
						Router.go('rolesSubmit', {_id: error.details})
				}
				else {
					Router.go('rolesSubmit', {_id: id});
				}
			});
			Router.go('rolesSubmit');
		//post._id = Posts.insert(post);
		//Router.go('postPage', post);
	}
});
