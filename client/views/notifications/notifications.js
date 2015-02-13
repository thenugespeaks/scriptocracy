Template.notifications.helpers({
	notifications: function() {
		return	Notifications.find({userId: Meteor.userId(), read: false});
	},
	notificationCount: function() {
		console.log('notificationCount');
		return Notifications.find({userId: Meteor.userId(), read: false}).count();
	},
	notificationPostPath: function() {
		return Router.routers.postPage.path({_id: this.postId});
	},
	notificationOpportunityPath: function() {
		console.log('notification _id = ' + this.postId);
		return '<a href=/opportunities/'+ this.postId + '><strong>commenterName</strong> commented on your post</a>';
		//return Router.routers.opportunityPage.path({_id: this.postId});
	}
})


Template.notifications.events({
	'click a': function() {
		Notifications.update(this._id, {$set: {read: true}});
		return true;
	}
})
