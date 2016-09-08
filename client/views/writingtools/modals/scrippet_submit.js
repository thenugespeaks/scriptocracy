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
		var chkTweetOpp = $('#tweetOpp').is(':checked');
		var chkPrivateOpp = $('#privateOpp').is(':checked');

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
			isPrivate: chkPrivateOpp,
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
					if (chkTweetOpp == true){
						//tweet this if tweet is checked and use is admin
						var bitlyToken = 'c2de806153752ed95d062f3567f5b95d11f06f43';
				        var apiUrl = 'https://api-ssl.bitly.com/v3/shorten?access_token=' + bitlyToken;
				        apiUrl = apiUrl + '&longUrl=http://scriptocracy.net/opportunities/page/opportunity_page/' + id;

				        HTTP.call( 'GET', apiUrl, {}, function( error, response ) {
							  if ( error ) {
							    console.log( error );
							  } else {

								var shortUrl = response.data.data.url;
								tweetStatus = tweetStatus.replace('[URL]', shortUrl);

								Meteor.call('newTweet', tweetStatus, function callback(error, tweets) {

							  	     if (error) {
							  	         console.log("error: " + error);

							  	     } else {
							  	         console.log('successful tweet!');
							  	     }

							  	 });
							  }
							});
					}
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
