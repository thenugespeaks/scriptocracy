MyScripts = new Meteor.Collection('myscripts');

MyScripts.allow({
	update: ownsDocument,
	remove: ownsDocument
});

MyScripts.deny({
	update: function(userId, myscripts, fieldNames) {
		//may only edit the following two fields:
		return (_.without(fieldNames, 'title', 'type', 'details').length > 0);
	}
});

Meteor.methods({
	myscript: function(myScriptAttributes) {
		var user = Meteor.user(),
		scriptWithSameTitle = MyScripts.findOne({title: myScriptAttributes.title, userId: Meteor.userId()});


		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to login to post new script");

		//ensure the post has a title
		if (!myScriptAttributes.title)
			throw new Meteor.Error(422, "Please fill in a title");

		//check that there are no previous posts with the same link
		if (myScriptAttributes.title && scriptWithSameTitle) {
			throw new Meteor.Error(302,
				"This script has already been added",
				scriptWithSameTitle._id);
		}

		//pick out the whitelisted keys
		var myscript = _.extend(_.pick(myScriptAttributes, 'title', 'message', 'type'), {
			title: myScriptAttributes.title ,
			userId: user._id,
			author: user.username,
			type: myScriptAttributes.type,
			details: myScriptAttributes.details,
			dateCreated: new Date().getTime(),
			opportunities: []

		});

		//wait for 5 seconds
		/*if (! this.isSimulation) {
			var Future = Npm.require('fibers/future');
			var future = new Future();
			Meteor.setTimeout(function() {
				future.return();
			}, 5 * 1000);
			future.wait();
		}
		*/

		var myScriptId = MyScripts.insert(myscript);
		return myScriptId;
	},
	myscripts: function(){
		var scriptCount = MyScripts.find({userId: Meteor.userId()}).count();
		console.log("inside collection/myscripts");
		console.log("---count = " + scriptCount);
		return MyScripts.find({userId: Meteor.userId()});
	},
	assignOpportunity: function(myScriptId, oppId){
		var user = Meteor.user();
		console.log("inside assignOpportunity: " + myScriptId + "-" + oppId);
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to log in to assign this opportunity");


	    //MyScripts.update({_id: myScriptId},{$addToSet: {opportunities: { oppID: oppId}}});
	    MyScripts.update({_id: myScriptId},{
	    	$addToSet: {opportunities:
	    					{ oppID: oppId,
	    					  oppStatus: 'Watching',
	    					  dateStarted: new Date(),
	    					  notes: ''
	    					}
	    				}
	    			});

	},
	assignActor: function(myScriptId, actorID, chkRoleIds){
		var user = Meteor.user();
		console.log("inside assignActor: " + myScriptId + "-" + actorID);
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to log in to assign this actor");


	    //MyScripts.update({_id: myScriptId},{$addToSet: {opportunities: { oppID: oppId}}});
	    MyScripts.update({_id: myScriptId},{
	    	$addToSet: {actors:
	    					{ actorID: actorID,
	    					  actorStatus: 'Watching',
	    					  dateStarted: new Date(),
									roles: chkRoleIds,
	    					  notes: ''
	    					}
	    				}
	    			});

	},
	addRoles: function(myScriptId, objRole){
		var user = Meteor.user();
		console.log("inside addRoles: " + myScriptId);
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to log in to add this role");


	    //MyScripts.update({_id: myScriptId},{$addToSet: {opportunities: { oppID: oppId}}});
	    MyScripts.update({_id: myScriptId},{
	    	$addToSet: {roles:
	    					{
									_id: objRole._id,
									character: objRole.character,
	    					  description: objRole.description,
									ageRange: objRole.ageRange,
									gender: objRole.gender
	    					}
	    				}
	    			});

	},
	changeStatus: function(scriptOppIDs, statusText){
		var user = Meteor.user();

		var params = scriptOppIDs.split('-');
		var myScriptId = params[0];
		var oppID = params[1];

		console.log("inside changeStatus: myScriptId = " + myScriptId + " | oppID = " + oppID + " statusText = " + statusText);
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to log in to assign this opportunity");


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
		MyScripts.update({_id: myScriptId, userId: Meteor.userId(), 'opportunities.oppID': oppID},{
	    	$set: { 'opportunities.$.oppStatus': statusText.replace('\n', '') }
	    			});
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
		MyScripts.update({_id: myScriptId, userId: Meteor.userId(), 'actors.actorID': actorID},{
	    	$set: { 'actors.$.actorStatus': statusText.replace('\n', '') }
	    			});
	},
	deleteActorFromRole: function(scriptActorRoleID){
		var user = Meteor.user();
		var params = scriptActorRoleID.split('~');
		var scriptID = params[0];
		var actorID = params[1];
		var roleID = params[2];
		//now we remove the watcher from the opportunity and decrement the watch count.

	console.log("unassigning role: " + scriptActorRoleID);
	MyScripts.update({_id: scriptID}, {$pull: {actors: { actorID: actorID, roles: roleID}}});

	  //db.opportunities.update({_id: "BbNdFjjaGhLpn7yrQ"}, {$inc: {"watches": -1}}, {$pull: {watchers: { userId: "F2LaFXa8ZCkYCrADH"}}});
	  //db.opportunities.update({_id: "BbNdFjjaGhLpn7yrQ"}, {$inc: {"watches": -1}});
	 //Opportunities.update({_id: oppID}, {$inc: {watches: -1}}, false, false);

 },
	deleteOpportunityFromScript: function(hddnOppScriptID){
		var user = Meteor.user();
		var params = hddnOppScriptID.split('-');
		var oppID = params[0];
		var myScriptId = params[1];


		console.log("inside deleteOpportunityFromScript: myScriptId = " + myScriptId + " | oppID = " + oppID);
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to log in to assign this opportunity");

	//remove this opportunity from script list
	 MyScripts.update({_id: myScriptId}, {$pull: {opportunities: {oppID: oppID}}}, false, false);


	},
	submissionNotes: function(notesAttributes) {

		console.log("inside submissionNotes");

		var params = notesAttributes.split('-');

		//[0] = oppNote text
		var oppID = params[1];
		var myScriptId = params[2];
		var note = params[3];

		console.log("oppID =" + oppID);
		console.log("myScriptId =" + myScriptId);
		console.log("note =" + note);

		MyScripts.update({_id: myScriptId, userId: Meteor.userId(), 'opportunities.oppID': oppID},{
	    	$set: { 'opportunities.$.notes': note }
	    			});
	}

});
