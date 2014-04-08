SubmissionNotes = new Meteor.Collection('submissionnotes');

Meteor.methods({
	submissionNotes: function(notesAttributes) {

		console.log("inside submissionNotes");

		var user = Meteor.user();
		var oppId = Opportunities.findOne(notesAttributes.oppId);
		var scriptId = MyScripts.findOne(notesAttributes.scriptId)

		if (!user)
			throw new Meteor.Error(401, "You need to login to add a note");

		if (!notesAttributes.body)
			throw new Meteor.Error(422, "Please write some content");

		if (!post)
			throw new Meteor.Error(422, "You must comment on a post");

		note = _.extend(_.pick(notesAttributes, 'noteId', 'note'), {
			userId: user._id,
			author: user.username,
			note: notesAttributes.note,
			scriptId: scriptId,
			oppId: oppId,
			submitted: new Date()
		});

		//update the post with the number of comments
		//SubmissionNotes.update(comment.postId, {$inc: {commentsCount: 1}});

		//create comment, save the id
		note._id = SubmissionNotes.insert(note);


		return note._id;
	}

});
