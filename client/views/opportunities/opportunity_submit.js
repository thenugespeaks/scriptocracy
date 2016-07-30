Template.opportunitySubmit.helpers({

	getTags: function(){
		return Tags.find({},{sort: ["tagName", "asc"]});
	},
	loadTinyMCE: function(){

            Meteor.defer(function() {
                tinymce.init({
                        selector: "#message",
                         toolbar: false,
                         statusbar: false,
                         height: 300,
                            plugins: "link",
                            relative_urls: false,
                            remove_script_host: false
                     });
            });
	}
});

Template.opportunitySubmit.events({
	'submit form': function(e) {
		e.preventDefault();

		var checkedTags = $('input:checkbox[name=tags]:checked').map(function() { return this.value; }).get();
		var chkTweetOpp = $('#tweetOpp').is(':checked');
		var chkPrivateOpp = $('#privateOpp').is(':checked');
		var createdByAdmin = '0';

		var isUserAdmin = false;
		var userEmail = Meteor.user().emails[0].address;

		if (userEmail == 'admin@scriptocracy.com' || userEmail == 'admin@scriptocracy.net') {
			isUserAdmin = true;
		}

		if (chkPrivateOpp){
			createdByAdmin = '0';
		} else {
			createdByAdmin = '1';
		}

		//format deadline date
		var deadline = $(e.target).find('[name=deadline]').val();
		deadline = new Date(deadline);

		var tweetStatus = $(e.target).find('[name=ta-tweetMsg]').val();

		var opportunity = {
			url: $(e.target).find('[name=url]').val(),
			title: $(e.target).find('[name=title]').val(),
			message: $(e.target).find('[name=message]').val(),
			//message: $('#message').html(),
			deadline: deadline,
			createdByAdmin: createdByAdmin,
			category: $(e.target).find('[name=opp-category]').val(),
			location: $(e.target).find('[name=opp-location]').val(),
			additionalInfo: $(e.target).find('[name=additional-info]').val(),
			tags: checkedTags
		}

		//function call to collections/opportunities.js
		Meteor.call('opportunity', opportunity,
			function(error, id) {
				if (error) {
					//display error to user
					throwError(error.reason);

					if (error.error === 302)
						Router.go('opportunityPage', {_id: error.details})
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
					Router.go('opportunityPage', {_id: id});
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
			var deadline = $("input[name=deadline]").val();
			tweetStatus = tweetStatus + ' due ' + moment(deadline).format('MM/DD/YYYY') + ' [URL] ' + ' #scriptocracy';
			$('#divTweetTextArea').val(tweetStatus);
			$('#lbl-tweet-count').text((131-tweetStatus.length));
			$('#divTweetMsg').show();
			$('#lbl-tweet-count').show();
		}

	},
	'click .label-tags': function(e) {
		checkedTags = $('input:checkbox[name=tags]:checked').map(function() { return this.value; }).get();
		console.log('checked tags: ' + checkedTags);


		 $(e.target).find('[name=tags]').each(function () {
       var sThisVal = (this.checked ? $(this).val() : "");

  		});
	},
	'keypress #divTweetTextArea': function(e){
		var tweetLength = $('#divTweetTextArea').val().length;
		$('#lbl-tweet-count').text((131-tweetLength));
	},
	'change #url': function(e) {
		e.preventDefault();
		var url = $('input:text[name=url]').val();
		console.log('url=' + url);

		Meteor.call('scrapeWebsite', url, function(error, results){

			if (error) {
				console.log("error: " + error);

			} else if (results.statusCode == 200){
				//console.log(results.content);

				tinyMCE.activeEditor.settings.document_base_url = url;
				tinyMCE.activeEditor.baseURI = url;

				//var cleanHTML = CleanHTML(url, results.content);
				var cleanHTML = results.content;
				tinyMCE.activeEditor.setContent(cleanHTML);

				//set title
				var xmlString = cleanHTML;
				parser = new DOMParser();
				doc = parser.parseFromString(xmlString, "text/html");
				var title = doc.getElementsByTagName('title');

				if (title.length > 0) {

					$('input[name=title]').val(title[0].innerText.trim());

				}

			}

			//var content = JSON.parse(results.data);

		});

	}


});
