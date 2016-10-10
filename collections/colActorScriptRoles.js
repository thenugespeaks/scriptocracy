ScriptRoles = new Meteor.Collection('scriptRoles');
ActorRoles = new Meteor.Collection('actorRoles');

ScriptRoles.allow({
	update: ownsDocument,
	remove: ownsDocument
});


Meteor.methods({
	addScriptRole: function(myScriptAttributes) {
		var user = Meteor.user();
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to login to add a new script role");
        console.log("inside addScriptRole");
        console.log("myScriptAttributes.scriptID = " + myScriptAttributes.scriptID);
        console.log("myScriptAttributes.character = " + myScriptAttributes.character);
        console.log("myScriptAttributes.description = " + myScriptAttributes.description);
        console.log("myScriptAttributes.ageRange = " + myScriptAttributes.ageRange);
        console.log("myScriptAttributes.gender = " + myScriptAttributes.gender);

		var myscriptRole = {
            _id: Random.id(),
            scriptID: myScriptAttributes.scriptID,
			userID: Meteor.userId(),
            character: myScriptAttributes.character,
            description: myScriptAttributes.description,
			ageMin: myScriptAttributes.ageMin,
			ageMax: myScriptAttributes.ageMax,
			ethnicity: myScriptAttributes.ethnicity,
            gender: myScriptAttributes.gender
		};

        console.log("succesfully set myscriptRole object");

		var myScriptRoleId = ScriptRoles.insert(myscriptRole);
        console.log("Insert successful - myScriptRoleId = " + myScriptRoleId);
		return myScriptRoleId;
	},
	editScriptRole: function(myRole) {
		var user = Meteor.user();
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to login to add a new script role");

		ScriptRoles.update({_id: myRole.roleID},{
			$set: {
				character: myRole.character,
				description: myRole.description,
				ageMin: myRole.ageMin,
				ageMax: myRole.ageMax,
				gender: myRole.gender,
				ethnicity: myRole.ethnicity
			}
		});
        console.log("update successful - myRole.roleID = " + myRole.roleID);
		return true;
	},
	newCampaignRoles: function(objCampaign) {
		var user = Meteor.user();
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to login to add a new script role");

		//get all roles for parent script, and insert into newly created campaign
		ScriptRoles.find({scriptID: objCampaign.parentScriptId}).forEach(function(roles){

			var newScriptRoleId = Random.id();
			var myscriptRole = {
	            _id: newScriptRoleId,
	            scriptID: objCampaign.campaignId,
				userID: Meteor.userId(),
	            character: roles.character,
	            description: roles.description,
				ageMin: roles.ageMin,
				ageMax: roles.ageMax,
				ethnicity: roles.ethnicity,
	            gender: roles.gender
			};
			var myScriptRoleId = ScriptRoles.insert(myscriptRole);

	        console.log("Insert successful - myScriptRoleId = " + myScriptRoleId);

			if(objCampaign.duplicateCampaign == 'true'){
				//copy all assigned actors and insert into new script roles
				var rank = 0;

				ActorRoles.find({roleID: roles._id}).forEach(function(actorRoles){
					//for each actor role in roles, insert new record into ActorRoles
					rank = rank + 1;
					var myActorRole = {
			            _id: Random.id(),
						userID: Meteor.userId(),
			            scriptID: objCampaign.campaignId,
			            roleID: newScriptRoleId,
			            actorID: actorRoles.actorID,
						rank: rank
					};

					//reset rank
					rank = 0;

					var myActorRoleId = ActorRoles.insert(myActorRole);
			        console.log("Insert successful - myActorRoles id/roleID/scriptID: " + myActorRoleId + " " + newScriptRoleId + " " + objCampaign.campaignId);
				})
			}
		});
        console.log("succesfully set myscriptRole object");


		return true;
	},
    assignActor: function(myScriptId, actorID, roleID){

		var user = Meteor.user();
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to login to assign an actor to a role");
        console.log("inside assignActor");
		console.log("myScriptId="+myScriptId);
		console.log("actorID="+actorID);
		console.log("roleID="+roleID);
		//split multi roles
		var arrRoles = roleID.split(',');

		console.log("arrRoles.length = "+arrRoles.length);

		for (i=0; i< arrRoles.length; i++){
			//check if existing role/actor assignment.  If not, insert.
			if (ActorRoles.find({roleID: arrRoles[i], actorID: actorID, scriptID: myScriptId}).count() == 0){
				var myActorRole = {
		            _id: Random.id(),
					userID: Meteor.userId(),
		            scriptID: myScriptId,
		            roleID: arrRoles[i],
		            actorID: actorID,
					rank: 0
				};

				var myActorRoleId = ActorRoles.insert(myActorRole);
		        console.log("Insert successful - myActorRoleId = " + myActorRoleId);
			} else {
				console.log("Actor already assigned to this role/script: " + arrRoles[i] + "-" + actorID + "-" + myScriptId);
			}

		}
		return true;

	},
	SetCastingPositions: function(order) {
		var user = Meteor.user();
		//scriptID~ActorID~ActorRoleID
		//McML3eoSnpSYWX93r~Q9h3mcETFwuWXK2JL~5AFyrEWesHskQMjXY
		//split by comma then tilda
		var arrNumRoles = order.split(',');

		for (var i = 0; i < arrNumRoles.length; i++) {
			var arrOrderItems = arrNumRoles[i].split('~');

			console.log('SetCastingPositions: actorRoleID = ' + arrOrderItems[2] + ' scriptId=' + arrOrderItems[0] + ' castingPosition=' + i);
			ActorRoles.update({_id: arrOrderItems[2]}, {
					$set: {
						rank: i
					}
				});
		}

	},
	addRoles: function(myScriptId, objRole){
		var user = Meteor.user();
		console.log("inside addRoles: " + myScriptId);
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to log in to add this role");


	    //MyScripts.update({_id: myScriptId},{$addToSet: {opportunities: { oppID: oppId}}});
	    ScriptRoles.update({_id: myScriptId},{
	    	$addToSet: {roles:
	    					{
								_id: objRole._id,
								userID: Meteor.userId(),
								character: objRole.character,
						  		description: objRole.description,
								ageRange: objRole.ageRange,
								gender: objRole.gender
	    					}
	    				}
	    			});

	},
	updateRoleDetails: function(roleId, roleDetails){
		var user = Meteor.user();
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to log in to update this role");

	    ScriptRoles.update({_id: roleId},{
	    	$set: {
				character: roleDetails.character,
				description: roleDetails.description
			}
		});

	},
	deleteScriptRole: function(roleId){
		console.log("inside deleteScriptRole: " + roleId);
	    ScriptRoles.remove(roleId);
	},
	changeCastingStatus: function(scriptActorIDs, statusText){
		var user = Meteor.user();

		var params = scriptActorIDs.split('-');
		var myScriptId = params[0];
		var actorID = params[1];

		console.log("inside changeStatus: myScriptId = " + myScriptId + " | actorID = " + actorID + " statusText = " + statusText);
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to log in to change this casting status");


	    //MyScripts.update({_id: myScriptId},{$addToSet: {opportunities: { oppID: oppId}}});
	    /*
	    MyScripts.update({_id: myScriptId, userId: Meteor.userId(), 'opportunities.oppID': oppID},{
	    	$set: {opportunities:
	    					{
	    					  oppStatus: statusText
	    					}
	    				}
	    			});
*/
		ScriptRoles.update({_id: myScriptId, userId: Meteor.userId(), 'actors.actorID': actorID},{
	    	$set: { 'actors.$.actorStatus': statusText.replace('\n', '') }
	    			});
	},
	deleteRole: function (roleId) {
		//first delete any actors associated with this script role
		console.log('deleteRole: ' + roleId);
		ActorRoles.remove({roleID: roleId, userID: Meteor.userId()})
		console.log('actors deleted');
		ScriptRoles.remove({_id: roleId, userID: Meteor.userId()});
		console.log('script role deleted');

		return true;
	},
	deleteActorFromRole: function(scriptActorRoleID){
		var user = Meteor.user();
		var params = scriptActorRoleID.split('~');
		var scriptID = params[0];
		var actorID = params[1];
		var roleID = params[2];
		//now we remove the watcher from the opportunity and decrement the watch count.

	console.log("unassigning role: " + scriptActorRoleID);
	ActorRoles.remove(roleID);
	//ScriptRoles.update({_id: scriptID}, {$pull: {actors: { actorID: actorID, roles: roleID}}});

	  //db.opportunities.update({_id: "BbNdFjjaGhLpn7yrQ"}, {$inc: {"watches": -1}}, {$pull: {watchers: { userId: "F2LaFXa8ZCkYCrADH"}}});
	  //db.opportunities.update({_id: "BbNdFjjaGhLpn7yrQ"}, {$inc: {"watches": -1}});
	 //Opportunities.update({_id: oppID}, {$inc: {watches: -1}}, false, false);

 }



});
