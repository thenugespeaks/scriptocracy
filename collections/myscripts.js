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
			opportunities: [],
			isCampaign: false

		});

		var myScriptId = MyScripts.insert(myscript);
		return myScriptId;
	},
	newCampaignScript: function(myScriptAttributes) {
		var user = Meteor.user(),
		scriptWithSameTitle = MyScripts.findOne({title: myScriptAttributes.title, userId: Meteor.userId()});

		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to login to post new script");

		//ensure the post has a title
		if (!myScriptAttributes.campaignName)
			throw new Meteor.Error(422, "Please fill in a title");

		//check that there are no previous posts with the same link
		if (myScriptAttributes.campaignName && scriptWithSameTitle) {
			throw new Meteor.Error(302,
				"Please enter a unique campaign name",
				scriptWithSameTitle._id);
		}

		var modelScript = MyScripts.find({_id: myScriptAttributes.parentScriptId});

		var myscript = {
			title: myScriptAttributes.campaignName,
			userId: user._id,
			author: user.username,
			type: modelScript.type,
			details: modelScript.details,
			dateCreated: new Date().getTime(),
			isCampaign: true
		};

		if (myScriptAttributes.duplicateCampaign == 'true'){
			myscript.parentScriptId = myScriptAttributes.parentScriptId;
		} else {
			myscript.parentScriptId = '';
		}

		var myScriptId = MyScripts.insert(myscript);
		console.log("new campaign created: " + myScriptId);
		return myScriptId;
	},
	deleteCampaign: function (campaignScriptId) {
		MyScripts.remove({_id: campaignScriptId, userId: Meteor.userId()});
		console.log('script/campaign deleted');
		return true;
	},
	myscripts: function(){
		var scriptCount = MyScripts.find({userId: Meteor.userId()}).count();
		console.log("inside collection/myscripts");
		console.log("---count = " + scriptCount);
		return MyScripts.find({userId: Meteor.userId()});
	},
	changeStatus: function(scriptOppIDs, statusText){
		var user = Meteor.user();
		debugger;
		var params = scriptOppIDs.split('~');
		var myScriptId = params[0];
		var oppID = params[1];
		var dateSent = "";
		var dateAccepted = "";
		var dateRejected = "";

		console.log("inside changeStatus: myScriptId = " + myScriptId + " | oppID = " + oppID + " statusText = " + statusText);
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to log in to assign this opportunity");

		if (statusText == 'Sent'){
			dateSent = new Date();
		} else if (statusText == 'Accpeted'){
			dateAccepted = new Date();
		} else if (statusText == 'Rejected'){
			dateRejected = new Date();
		}

	    MyScripts.update({_id: myScriptId, userId: Meteor.userId(), 'opportunities.oppID': oppID}, {
					$set: { 'opportunities.$.oppStatus': statusText,
							'opportunities.$.dateSent': dateSent,
							'opportunities.$.dateAccepted': dateAccepted,
							'opportunities.$.dateRejected': dateRejected
				 			}
			    		});

	},
	assignOpportunity: function(myScriptId, oppId){
		var user = Meteor.user();
		console.log("inside assignOpportunity: " + myScriptId + "-" + oppId);
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to log in to assign this opportunity");

		if (myScriptId.length == 0){
			throw new Meteor.Error(401, "You must select at least one script to assign to an opportunity");
		} else {
			for (var i = 0; i < myScriptId.length; i++) {
				//console.log('assigning script ' + myScriptId[i]);
				MyScripts.update({_id: myScriptId[i] },{
			    	$addToSet: {opportunities:
			    					{ oppID: oppId,
			    					  oppStatus: 'Watching',
			    					  dateStarted: new Date(),
			    					  notes: ''
			    					}
			    				}
			    			});
			}


		}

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

		var params = notesAttributes.split('~');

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
