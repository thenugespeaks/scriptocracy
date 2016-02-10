ReportsLog = new Meteor.Collection('reportslog');

Meteor.methods({
	reportsLog: function(reportsAttributes) {

		reportsLog = _.extend(_.pick(reportsAttributes, 'dateSent', 'userId', 'userEmail', 'htmlBody'), {
			dateSent: new Date(reportsAttributes.dateSent),
			userId: reportsAttributes.userId,
			userEmail: reportsAttributes.userEmail,
			type: reportsAttributes.type,
			htmlBody: reportsAttributes.htmlBody
		});


		var reportsLogId = ReportsLog.insert(reportsLog);
		return reportsLogId;

	}

});
