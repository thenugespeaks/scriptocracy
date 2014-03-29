Comments = new Meteor.Collection('comments');

Meteor.methods({
	comment: function(commentAttributes) {
		var user = Meteor.user();
		var post = Opportunities.findOne(commentAttributes.postId);
		console.log("postid = " + commentAttributes.postId)
		//ensure the user is logged in
		//test comment nitrous
		if (!user)
			throw new Meteor.Error(401, "You need to login to make comments");

		if (!commentAttributes.body)
			throw new Meteor.Error(422, "Please write some content");

		if (!post)
			throw new Meteor.Error(422, "You must comment on a post");

		comment = _.extend(_.pick(commentAttributes, 'postId', 'body'), {
			userId: user._id,
			author: user.username,
			submitted: new Date().getTime()
		});

		//update the post with the number of comments
		Opportunities.update(comment.postId, {$inc: {commentsCount: 1}});

		//create comment, save the id
		comment._id = Comments.insert(comment);

		//now create a notification informing the user there's a new comment
		createCommentNotification(comment);

		return comment._id;
	}

});
