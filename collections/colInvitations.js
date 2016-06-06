Invitations = new Meteor.Collection('invitations');

Invitations.allow({
	update: ownsDocument
});

Meteor.methods({
	sendInvitations: function(invitationAttributes) {
		var user = Meteor.user();
        var userName = Meteor.user().username;
		//var quote = WritingQuotes.findOne(commentAttributes.writingQuoteId);
		var indexNum = Actors.find().count();

        var hostName = process.env.ROOT_URL; //this is for localhost and modulus testing

		//ensure the user is logged in
		//test comment nitrous
		if (!user)
			throw new Meteor.Error(401, "You need to login to send invitations");

        //parse through comma seperated list of emails
        var arrEmails = invitationAttributes.Email.split(',');
        var thisEmail = "";



		var invitationId;
        for (i=0; i< arrEmails.length; i++){
            thisEmail = arrEmails[i];


            invitationId = Invitations.insert({
                email: thisEmail,
                status: "sent",
                invitationHost: invitationAttributes.invitationHost,
                dateInvited: new Date()
            });

            //add invitationId to email body
			console.log("invitationId = " + invitationId);
			var htmlBody = '<div><a href="'+hostName+'" style="color:#428bca;font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:28px;line-height:28px;" target="_blank">Scriptocracy</a></div><br>';
	        var txtInvitationHeader = "<h4 style='font-family:Helvetica Neue,Arial,sans-serif;font-weight:normal;text-decoration:none;font-size:22px;line-height:15px;margin-left:5px'>Invitation to join</h4>"

	         var txtEmailFooter = "<br><div style='padding:0px 15px 15px 15px;font-family:Helvetica Neue,Arial,sans-serif;text-align:left;color:#999999;font-size:12px;line-height:16px;text-decoration:none;border-bottom:1px #e0e7f0 solid;'>" +
	            "You are receiving this e-mail because you are using or someone you know is using the Scriptocracy service.  If you would like to stop receiving these e-mails or change the frequency of e-mails, please visit: " +
	            "<a href='"+ hostName + "usersettings/emailsubscription/" + "' target='_blank'>Update your email subscription</a></div>";

			var invitationBody = "<div>" + userName + " has invited you to join its organization page on Scriptocracy. Please click on the following link to accept:<br>" +
	         "<a href='"+ hostName + "usersettings/acceptInvitation/"+invitationId + "' target='_blank'>Accept invitation</a></div>";

	        htmlBody = htmlBody + txtInvitationHeader + invitationBody + txtEmailFooter;

            console.log("Invitation htmlBody sent to " + thisEmail + ": " + htmlBody);

            Email.send({
                  to: thisEmail,
              from: 'postmaster@scriptocracy.net',
              subject: userName + ' has invited you to its organization',
              text: '',
        html: htmlBody
              });

			  htmlBody = "";

        }
		return true;

	},
	deleteInvitation: function(inviteId){

	console.log("deleting invitation");
	Invitations.remove(inviteId);
	return true;

	},
	updateInvitationStatus: function(inviteId){

	console.log("accepting invitation for " + inviteId);

	Invitations.update({
		_id: inviteId
	  },
	  {$set: {'status': 'accepted'}});
	return true;

	}

});
