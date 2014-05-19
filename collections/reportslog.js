ReportsLog = new Meteor.Collection('reportslog');

Meteor.methods({
	reportsLog: function(reportsAttributes) {

		reportsLog = _.extend(_.pick(reportsAttributes, 'userId', 'userEmail', 'htmlBody'), {
			dateSent: new Date(),
			userId: reportsAttributes.userId,
			userEmail: reportsAttributes.userEmail,
			htmlBody: reportsAttributes.htmlBody
		});


		var reportsLogId = ReportsLog.insert(reportsLog);
		return reportsLogId;

	}

});