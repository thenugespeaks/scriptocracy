Scrippets = new Meteor.Collection('scrippets');
console.log('Scrippets.find().count = ' + Scrippets.find().count());
/*
if (Scrippets.find().count() == 0){

    Scrippets.insert({
        title: 'Powerful Storytelling is Creating and Managing Expectations',
        url: null,
        dateCreated: new Date(),
        ownerId: '4ZsvqjJXFC8RkyBdA',
        isPrivate: false,
        tags: ['character','plot','structure'],
        upvotes: [{userId: '4ZsvqjJXFC8RkyBdA'}],
        scrippetTex: "Everything I'm about to write comes from something I once heard a dude say about \
        classical music, and I wish I remembered his name because his words have come to completely inform \
        my thoughts about how stories work. To the extent I think generalizations are meaningful/useful \
        (though none of this is very sexy), I suspect powerful storytelling is essentially about creating \
        and managing expectation. Any memorable experience I've had as an audience member or reader--satisfaction,\
         rage, disappointment, joy, triumph, revelation, loss--occurred because the author first built a set of\
          expectations inside me and then either paid them off, or subverted them in some interesting way. \
          Even shock comes about not out of randomness, but out of the obliteration of an expectation or set \
          of expectations. (This is why, in my opinion, certain narrative gestures--car accidents or natural \
              disasters, say--can come off as cheap, if they're deployed to raise the stakes of a situation or \
              force a reversal that's not otherwise built into the architecture of a story.) If I find, in the \
              theater or while reading, that I'm completely disengaged and unmoored, it's usually because the \
              thing I'm watching/reading hasn't created any expectation in me at all; I have no suspicions to \
              confirm or to be exploded, so I feel detached from the thing. Anyway. I guess if I had to define \
              structure, my impulse today is to say it's the system by which the author organizes and manipulates \
              audience expectation. I think this can apply even in cases where 'story' or 'narrative' isn't the point.\
               And I don't necessarily think artists think about it consciously while they're doing their thang. \
               But yeah. The organizing principle by which expectations are managed. (Hot, right?)",
        downvotes: []
    });

    Scrippets.insert({
        title: 'How plotting can kill your character',
        url: 'http://nofilmschool.com/2016/07/how-plotting-can-kill-your-character',
        dateCreated: new Date(),
        ownerId: '4ZsvqjJXFC8RkyBdA',
        isPrivate: false,
        tags: ['character','plot','structure'],
        upvotes: [{userId: '4ZsvqjJXFC8RkyBdA'}],
        downvotes: []
    });
    Scrippets.insert({
        title: '7 Lessons in outlining',
        url: 'http://www.scriptmag.com/features/balls-of-steel-7-lessons-in-outlining-first-draft-fear-oh-my',
        dateCreated: new Date(),
        ownerId: '4ZsvqjJXFC8RkyBdA',
        isPrivate: false,
        tags: ['outlines','plot','structure','first-draft'],
        upvotes: [{userId: '4ZsvqjJXFC8RkyBdA'}],
        downvotes: []
    });
    Scrippets.insert({
        title: '10 Stupid Writer Tricks That Might Actually Work',
        url: 'http://terribleminds.com/ramble/2013/06/05/ten-stupid-writer-tricks-that-might-actually-work/',
        dateCreated: new Date(),
        ownerId: '4ZsvqjJXFC8RkyBdA',
        isPrivate: false,
        tags: ['outlines','plot','structure','first-draft','tips','tricks'],
        upvotes: [{userId: '4ZsvqjJXFC8RkyBdA'}],
        downvotes: []
    });

}
*/

Scrippets.allow({
	update: ownsDocument,
	remove: ownsDocument
});

Scrippets.deny({
	update: function(userId, myscripts, fieldNames) {
		//may only edit the following two fields:
		return (_.without(fieldNames, 'title', 'type', 'details').length > 0);
	}
});

Meteor.methods({
	scrippet: function(myScriptAttributes) {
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
    voteScrippet: function(id, mode){
		var user = Meteor.user();
		console.log("inside voteScrippet: " + id + " mode: " + mode);
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to log in to upvote");

			if (mode.match('alreadyWatching'))
			{
				Scrippets.update({
			      _id: id,
			      upvotes: {userId: user._id}
			    }, {
			      $pull: {upvotes: {userId: user._id}}
			    });

			}
			else {
				Scrippets.update({
			      _id: id,
			      upvotes: {$ne: {userId: user._id}}
			    }, {
			      $addToSet: {upvotes: {userId: user._id}}
			    });

			}

	},
    /*
	changeStatus: function(scriptOppIDs, statusText){
		var user = Meteor.user();

		var params = scriptOppIDs.split('-');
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
				console.log('assigning script ' + myScriptId[i]);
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
	}*/

});
