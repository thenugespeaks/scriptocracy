Template.notifications.helpers({
	notifications: function() {
		console.log('getting notifications');
		return	Notifications.find({userId: Meteor.userId(), read: false});
	},
	notificationCount: function() {

		var notificationCount = Notifications.find({userId: Meteor.userId(), read: false}).count();
		console.log('notificationCount = ' + notificationCount);
		if (notificationCount > 0) {
			return notificationCount;
		} else return 0;
	},
	notificationPostPath: function() {
		return Router.routers.postPage.path({_id: this.postId});
	},
	notificationOpportunityPath: function() {
		console.log('notification _id = ' + this.postId);

		//var commenterId = Comments.find({postId: this.postId}).userId;
		//console.log('notifications:commenterId = ' + commenterId);
		var pic = Meteor.users.findOne({_id: this.commenterId}).profile.image;
		return '<a href=/opportunities/opportunity_page/'+ this.postId + '><img id="profile-picture" class="circular-commentor" src="'+pic+'"/>'+this.commenterName +' commented on your post</a>';
		//return Router.routers.opportunityPage.path({_id: this.postId});
	}
})


Template.notifications.events({
	'click a': function() {
		Notifications.update(this._id, {$set: {read: true}});
		return true;
	}
})
