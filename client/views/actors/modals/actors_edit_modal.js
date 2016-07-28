Template.actorsEditModal.created = function(){
  loadFilePicker('Aa9kl5bRmRhu4n9uTysMsz');
  //can leave out key if its in settings

};
Template.actorsEditModal.helpers({
	ActorToEdit: function(){
			var actorId = Session.get('actorDetailId');
			return Actors.find({_id: actorId});
	},
	getProfilePicture: function() {

		actorId = Session.get('actorDetailId');
		var colActors = Actors.find({_id: actorId});
        var pic = colActors.fetch();

        //get actor pic suggestions
        //var suggestionString = pic[0].FirstName + '+' + pic[0].LastName + '+actor+headshots';
        //Meteor.wrapAsync(getPicSuggestions(suggestionString, '#image-suggestions'));

        if (pic) {

    			//center the image
        var imgH = $("#profile-picture").height();
        var imgW = $("#profile-picture").width();
        if(imgW > imgH) {
            $(".container img").css("height", "100%");
            var conWidth = $(".container").width();
            var imgWidth = $(".container img").width();
            var gap = (imgWidth - conWidth)/2;
            $(".container img").css("margin-left", -gap);
        } else {
            $(".container img").css("width", "100%");
            var conHeight = $(".container").height();
            var imgHeight = $(".container img").height();
            var gap = (imgHeight - conHeight)/2;
            $(".container img").css("margin-top", -gap);
        }
          return pic[0].profile.image;
        } else return '/images/noimage.png';
  },
  makeEthnicityMultiSelect: function(){
       var strEthnicityMS = '<select id="ethnicity-multiselect-edit" class="ethnicity-multiselect-edit" multiple="multiple" placeholder="Search Ethnicity">';
            //call util function to get option items
          strEthnicityMS = strEthnicityMS + ethnicityDDItems + '</select>';
          return new Handlebars.SafeString(strEthnicityMS);
  },
  makeGenderMultiSelect: function(){
       var strGenderMS = '<select id="gender-multiselect-edit" class="gender-multiselect-edit" multiple="multiple" placeholder="Search Gender">';
            //call util function to get option items
          strGenderMS = strGenderMS + genderDDItems + '</select>';
          return new Handlebars.SafeString(strGenderMS);
  },
  makeLocationMultiSelect: function(){
       var strLocationMS = '<select id="location-multiselect-edit" class="locaation-multiselect-edit" multiple="multiple" placeholder="Search Location">';
            //call util function to get option items
          strLocationMS = strLocationMS + locationDDItems + '</select>';
          return new Handlebars.SafeString(strLocationMS);
  },
	preselectGender: function(Gender){
		//preselect dropdowns
		Meteor.defer(function() {
            $('#gender-multiselect-edit').multiselect('select', Gender);
		});

	},
    preselectEthnicity: function(EthnicRegion){
        //preselect dropdowns
		Meteor.defer(function() {
            $('#ethnicity-multiselect-edit').multiselect('select', EthnicRegion);
		});

    },
    preselectSAGAFTRA: function(SAGAFTRA){
		Meteor.defer(function() {
            if (SAGAFTRA == 'SAG-AFTRA'){
                $(".chkSAG-AFTRA").prop("checked", true);
            }

		});
    },
    preselectEquity: function(Equity){
		Meteor.defer(function() {
            if (Equity == 'Equity'){
                $(".chkEquity").prop("checked", true);
            }
		});
    },
	preselectLocation: function(Location){

	 	//preselect dropdowns
		Meteor.defer(function() {
            $('#location-multiselect-edit').multiselect('select', Location);
			});
	},
	preCheckTags: function(tags){

	 	console.log("preCheckTags: " + tags);


		Meteor.defer(function() {

			if (tags != null)
			{
				if (tags.length > 0)
				{
					var arrTags = tags.toString().split(",");

					for (var i in arrTags) {
						var tagId = ActorTags.findOne({tagName: arrTags[i]},{_id: 1});
						console.log("setting tag id " + tagId['_id'] + "-"+arrTags[i]);
						$('#' + tagId['_id']).prop('checked', true);
					}
				}
			}

		});

	},
	getTags: function(){
		return ActorTags.find({},{sort: ["tagName", "asc"]});
	},
	loadTinyMCE: function(actorNote){
        if (Session.get('uploadProfilePicInitiated') != true){
            Meteor.defer(function() {
                tinymce.init({
                        selector: "textarea",
                         toolbar: false,
                         statusbar: false,
                         height: 300,
                            plugins: "link",
                            relative_urls: false,
                            remove_script_host: false
                     });
                tinymce.activeEditor.setContent(actorNote);
        		// $.getScript("/client/assets/tinymce.min.js" )
        		//   .done(function( script, textStatus ) {
        		//
        		//     console.log( textStatus );
        		//   })
        		//   .fail(function( jqxhr, settings, exception ) {
        		//     console.log("getscript failed");
        		// });
            });
        }

	},
    makeRangeSlider: function(ageMin, ageMax){

            Meteor.defer(function() {

                // var noUiSlider = require('nouislider');
                // var wNumb = require('wnumb');
                import noUiSlider from 'nouislider';
                import wNumb from 'wnumb';

                var connectSlider = document.getElementById('connect');

                if (ageMin == null) {
                    ageMin = 20;
                }
                if (ageMax == null){
                    ageMax = 80;
                }

                noUiSlider.create(connectSlider, {
                    start: [ageMin, ageMax],
                    connect: true,
                    step: 5,
                    format: wNumb({
                        decimals: 0
                    }),
                    range: {
                        'min': 0,
                        'max': 100
                    }
                });

                var connectBar = document.createElement('div'),
                    connectBase = connectSlider.querySelector('.noUi-base');

                // Give the bar a class for styling and add it to the slider.
                connectBar.className += 'connect';
                connectBase.appendChild(connectBar);

                connectSlider.noUiSlider.on('update', function( values, handle, a, b, handlePositions ) {

                    var offset = handlePositions[handle];

                    // Right offset is 100% - left offset
                    if ( handle === 1 ) {
                        offset = 100 - offset;
                    }

                    // Pick left for the first handle, right for the second.
                    connectBar.style[handle ? 'right' : 'left'] = offset + '%';
                });

                var valueMin = document.getElementById('value-min-edit');
                var valueMax = document.getElementById('value-max-edit');

                // When the slider value changes, update the input and span
                connectSlider.noUiSlider.on('update', function( values, handle ) {
                    if ( handle ) {
                        valueMax.innerHTML = values[handle];
                    } else {
                        valueMin.innerHTML = values[handle];
                    }
                });

                Session.set('rangeSliderEditInitiated', true);

            });

    }

});


Template.actorsEditModal.events({
	'submit form': function(e) {
		e.preventDefault();

		var actorId = Session.get('actorDetailId');
        var checkedSAGAFTRA = "";
        var checkedEquity = "";
        var ageMin =  $('#value-min-edit').text();
        var ageMax =  $('#value-max-edit').text();

		var checkedTags = $('input:checkbox[name=tags]:checked').map(function() { return this.value; }).get();

        if($(e.target).find('[name=chkSAG-AFTRA]').prop('checked')){
            checkedSAGAFTRA = $(e.target).find('[name=chkSAG-AFTRA]').val()
        }
        if($(e.target).find('[name=chkEquity]').prop('checked')){
            checkedEquity = $(e.target).find('[name=chkEquity]').val()
        }

		var actorProperties = {
			Gender: $('#gender-multiselect-edit').val(),
			Website: $(e.target).find('[name=Website]').val(),
			FirstName: $(e.target).find('[name=FirstName]').val(),
			LastName: $(e.target).find('[name=LastName]').val(),
			Email: $(e.target).find('[name=Email]').val(),
			Phone: $(e.target).find('[name=Phone]').val(),
			Location: $('#location-multiselect-edit').val(),
            EthnicRegion: $('#ethnicity-multiselect-edit').val(),
            isSAGAFTRA: checkedSAGAFTRA,
            isEquity: checkedEquity,
            AgeRangeMin: ageMin,
            AgeRangeMax: ageMax,
            Notes: $(e.target).find('[name=message]').val(),
            dateUpdated: new Date(),
			tags: checkedTags

		}

		Actors.update(actorId, {$set: actorProperties}, function(error) {
			if (error) {
				//display the error to the user
				throw Error(error.reason);
			} else {
				//Router.go('actorsPage', {_id: actorId});
                Session.set('uploadProfilePicInitiated', null);
                $('#modal-actor-edit').modal("hide");
			}
		});
	},
    'change #ethnicity-multiselect-edit': function (e) {
		var selEthnicity = $('#ethnicity-multiselect-edit').val();
		Session.set('actor-edit-ethnicities', selEthnicity);
		//Router.current().searchMega(selEthnicity);
	},
	'click .delete': function(e) {
		e.preventDefault();

		if (confirm("Delete this Actor?")) {
			Actors.remove(actorId);
            Session.set('uploadProfilePicInitiated', null);
			$('#modal-actor-edit').modal("hide");
		}
	},
	'click .add-tag': function(e) {
		e.preventDefault();
		var tagName = $('input:text[name=add-tag]').val();
		console.log('tagName to add = ' + tagName);

		ActorTags.insert({
		tagName: tagName,
		isAdmin: 1
	});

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

				//don't set title on edit
				/*
				var xmlString = cleanHTML;
				parser = new DOMParser();
				doc = parser.parseFromString(xmlString, "text/html");
				var title = doc.getElementsByTagName('title');

				if (title.length > 0) {

					$('input[name=title]').val(title[0].innerText.trim());

				}
				*/

			}

			//var content = JSON.parse(results.data);

		});

	},
	'click .label-tags': function(e) {

		checkedTags = $('input:checkbox[name=tags]:checked').map(function() { return this.value; }).get();
		console.log('checked tags: ' + checkedTags);


		 $(e.target).find('[name=tags]').each(function () {
       var sThisVal = (this.checked ? $(this).val() : "");

  		});
	},
	'click #upload-edit': function (e) {
        e.preventDefault();
        console.log('uploading image');
        Session.set('uploadProfilePicInitiated', true);

        filepicker.pick(
        {
          mimetypes: ['image/gif','image/jpeg','image/png'],
          services: ['COMPUTER','DROPBOX','FACEBOOK','IMAGE_SEARCH','URL'],
          multiple: false
        },
        function(InkBlob){
          //var image = Images.findOne({userId:Meteor.userId()});

    			var actorId = Session.get('actorDetailId')
          Actors.update( { _id: actorId }, { $set: { 'profile.image': InkBlob.url, 'profile.updatedAt': new Date() }} );

          console.log('InkBlob.url=' + InkBlob.url);

          //update profile picture
          $('#profile-picture').attr("src", InkBlob.url);

        },
        function(FPError){
          if(FPError && FPError.code !== 101)
            alert(FPError.toString());
          }
        );
  }

});
