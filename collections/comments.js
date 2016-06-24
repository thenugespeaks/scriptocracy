Comments = new Meteor.Collection('comments');

Meteor.methods({
	comment: function(commentAttributes) {
	
		var user = Meteor.user();
		var commentType = commentAttributes.commentType;

		console.log("comments.js :: user._id=" + user._id);

		comment = _.extend(_.pick(commentAttributes, 'postId', 'body'), {
			id: commentAttributes.id,
			userId: user._id,
			author: user.profile.name,
			submitted: new Date().getTime(),
			commentType: commentType
		});

		if (commentType == 'actors') {

			var actor = Actors.findOne(commentAttributes.id);

			//update the actor with the number of comments
			Actors.update(comment.id, {$inc: {commentsCount: 1}});

			//create comment, save the id
			comment._id = Comments.insert(comment);

			//now create a notification informing the user there's a new comment
			createCommentNotification(comment);

			var actorName = actor.FirstName + ' ' + actor.LastName;

			var htmlBody = '<h2>New comment for actor: ' + actorName + '</h2><h3>' + user.profile.name;
			htmlBody = htmlBody + ' wrote:</h3><i>&quot;' + comment.body + '&quot;</i><hr>';
			htmlBody = htmlBody + '<small>' + moment(new Date()).format('MM-DD-YYYY, h:mm:ss a') + '</small>';


			//email comment to user
			Email.send({
				to: user.emails[0].address,
				from: 'postmaster@scriptocracy.net',
				subject: 'You have a new comment about ' + actorName,
				text: '',
				html: htmlBody
			});

		}
		else if (commentType == 'opportunities') {
			var post = Opportunities.findOne(commentAttributes.id);
			console.log("postid = " + commentAttributes.id)

			//update the post with the number of comments
			Opportunities.update(comment.id, {$inc: {commentsCount: 1}});

			//create comment, save the id
			comment._id = Comments.insert(comment);

			//now create a notification informing the user there's a new comment
			createCommentNotification(comment);

			//var user = Meteor.user();
			var htmlBody = '<h2>New comment for opportunity: ' + post.title + '</h2><h3>' + user.profile.name;
			htmlBody = htmlBody + ' wrote:</h3><i>&quot;' + comment.body + '&quot;</i><hr>';
			htmlBody = htmlBody + '<small>' + moment(new Date()).format('MM-DD-YYYY, h:mm:ss a') + '</small>';


			//email comment to user
			Email.send({
				to: post.author,
				from: 'postmaster@scriptocracy.net',
				subject: 'You have a new comment on your post: ' + post.title,
				text: '',
				html: htmlBody
			});


		}

		//ensure the user is logged in
		//test comment nitrous
		if (!user)
			throw new Meteor.Error(401, "You need to login to make comments");

		if (!commentAttributes.body)
			throw new Meteor.Error(422, "Please write some content");




		console.log("comment email sent! " + htmlBody);


		return comment._id;
	},
	deleteComment: function(id){
		Comments.remove({_id: id});
		return true;

	}

});
