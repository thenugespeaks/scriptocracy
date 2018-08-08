Template.scrippetSubmitModal.rendered = function() {
    this.$('.dt-deadline').datetimepicker();
	this.$('.dt-start-date').datetimepicker();
    Session.set('submitOppTagParms', null);
};

Template.scrippetSubmitModal.helpers({

	getTags: function(){
		return Tags.find({},{sort: ["tagName", "asc"]});
	},
	getDate: function(){
			return new Date();
	},
    makeScrippetsMultiSelect: function(){

		var strTags = '<select id="scrippets-tags-multiselect" class="scrippets-tags-multiselect" multiple="multiple">';
			//calling util function to return dd items
			strTags = strTags + scrippetsTagsDDItems + '</select>';
			return new Handlebars.SafeString(strTags);
	}
});

Template.scrippetSubmitModal.events({
	'submit form': function(e) {
		e.preventDefault();

		var checkedTags = Session.get('submitScrippetsTagParms');
		var chkPrivateScrippet = $('#privateScrippet').is(':checked');

		var isUserAdmin = false;
		var userEmail = Meteor.user().emails[0].address;

		if (userEmail == 'admin@scriptocracy.com' || userEmail == 'admin@scriptocracy.net') {
			isUserAdmin = true;
		}

		var tweetStatus = $(e.target).find('[name=ta-tweetMsg]').val();

		var scrippet = {
			url: $(e.target).find('[name=url]').val(),
			title: $(e.target).find('[name=title]').val(),
			scrippetText: $(e.target).find('[name=message-submit]').html(),
			isPrivate: chkPrivateScrippet,
            dateCreated: new Date(),
			tags: checkedTags
		}

		//function call to collections/opportunities.js
		Meteor.call('scrippet', scrippet,
			function(error, id) {
				if (error) {
					//display error to user
					MeteorisFlash.set('danger', error.message);
					throwError(error.reason);

					if (error.error === 302)
						Router.go('scrippetPage', {_id: error.details})
				}
				else {

                    $('#modal-add-scrippet').modal("hide");
					MeteorisFlash.set('success', 'Scrippet added');
				}
			});
	},
	'click .message': function(e) {
		//var noteIDs = e.currentTarget.id;
		 $('input[name=hdnMessage]').val(e.currentTarget.id);
		alert("e.currentTarget.id = " + e.currentTarget.id);

	},
	'click .add-tag': function(e) {
		e.preventDefault();
		var tagName = $('input:text[name=add-tag]').val();
		console.log('tagName to add = ' + tagName);

		Tags.insert({
		tagName: tagName,
		isAdmin: 1
	   });
	},
	'click #tweetOpp': function(e){
		var isVisible = $('#divTweetMsg').is(':visible');

		if (isVisible){
			$('#divTweetMsg').hide();
			$('#lbl-tweet-count').hide();
		} else {
			var tweetStatus = $("input[name=title]").val();
			tweetStatus = tweetStatus + ' [URL] ' + ' #scrippets';
			$('#divTweetTextArea').val(tweetStatus);
			$('#lbl-tweet-count').text((131-tweetStatus.length));
			$('#divTweetMsg').show();
			$('#lbl-tweet-count').show();
		}

	},
  // 'click .find-names': function(e){
  //
  //   var str = $('#message-submit').html()
  //   var re = /[A-Z]([a-z]+|\.)(?:\s+[A-Z]([a-z]+|\.))*(?:\s+[a-z][a-z\-]+){0,2}\s+[A-Z]([a-z]+|\.)/g;
  //   var found = str.match(re);
  //
  //   console.log('found names: ' + found);
  //
  //   var htmlBody = '';
  //
  //   if(found.length > 0){
  //
  //     for (i=0; i < found.length; i++){
  //       var arrName = found[i].split(' ');
  //       if (arrName.length > 2){
  //         var firstName = arrName[0] + ' ' + arrName[1];
  //         var lastName = arrName[2];
  //       } else {
  //         var firstName = arrName[0];
  //         var lastName = arrName[1];
  //       }
  //
  //       //find actor in db
  //       var colActor = Actors.find({FirstName: firstName, LastName: lastName });
  //       htmlBody = htmlBody + '<div>'+firstName + ' ' + lastName + '<img src="'+colActor.profile.image[0].url+'"></img>'+'</div>'
  //
  //     }
  //
  //     console.log('htmlBody = ' + htmlBody);
  //   }
  //
	// },
    'change #scrippets-tags-multiselect': function (e) {
		var selOppTags = $('#scrippets-tags-multiselect').val();
		Session.set('submitScrippetsTagParms', selOppTags);
	},
	'keypress #divTweetTextArea': function(e){
		var tweetLength = $('#divTweetTextArea').val().length;
		$('#lbl-tweet-count').text((131-tweetLength));
	}
	// 'change #url': function(e) {
	// 	e.preventDefault();
	// 	var url = $('input:text[name=url]').val();
	// 	console.log('url=' + url);
    //
	// 	Meteor.call('scrapeWebsite', url, function(error, results){
    //
	// 		if (error) {
	// 			console.log("error: " + error);
    //             MeteorisFlash.set('danger', error.message);
    //
	// 		} else if (results.statusCode == 200){
    //
	// 			var cleanHTML = results.content;
    //             $('#message-submit').html(cleanHTML);
    //
	// 			//set title
	// 			var xmlString = cleanHTML;
	// 			parser = new DOMParser();
	// 			doc = parser.parseFromString(xmlString, "text/html");
	// 			var title = doc.getElementsByTagName('title');
    //
	// 			if (title.length > 0) {
	// 				$('input[name=title]').val(title[0].innerText.trim());
	// 			}
	// 		}
	// 	});
	// }


});
