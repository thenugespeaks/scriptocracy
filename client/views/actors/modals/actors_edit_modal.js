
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
        if (Array.isArray(pic[0].profile.image)){
  				return pic[0].profile.image[0].url;
  			} else {
  				return pic[0].profile.image;
  			}
          //return pic[0].profile.image;
        } else return '/images/noimage.png';
  },
  getAdditionalHeadshots: function(){

    var actorId = Session.get('actorDetailId')
    var colActors = Actors.find({_id: actorId});
    var actor = colActors.fetch();
    var pic = null;
		//return pic[0].profile.image;
    var counter = 0;
    var strHeadshotsHTML = '';

    var images = actor[0].profile.image;

    if(Array.isArray(images)){
			if(images.length > 1){
				for (var i = 0; i < images.length; i++) {
		      strHeadshotsHTML = strHeadshotsHTML + '<a href="#" id="'+images[i].url+'" class="image-additional-headshots">';
		      strHeadshotsHTML = strHeadshotsHTML + '<img height="75px" class="cover-xs headshot-thumbbnail" src="'+images[i].url+'"></a>';
		    }
			}
		}


    return new Handlebars.SafeString(strHeadshotsHTML);
	},
  getVideoReels: function (numReel) {

		var actorId = Session.get('actorDetailId')
		var strHeadshotsHTML = '';

    var colActors = Actors.find({_id: actorId});
		var actor = colActors.fetch()

    var videoReel1;
    var videoReel2;
		var videoReel3;
		var strVideo1 = "";
		var strVideo2 = ""
		var strVideo3 = "";
    var strHtml = "";

    if(numReel == 1){
      var videoReel1 = actor[0].VideoReel1;
      if (videoReel1 != undefined && videoReel1 != ""){
        //$('#video-edit-reel-1').val(videoReel1);

        strVideo1 = getVideoEmbedHtml(videoReel1);
        strHtml = '<div style="display: inline-block;"><br>' + strVideo1 + '</div>';

  		} else {
  			return '<h4>No videos submitted</h4>';
  		}
    } else if (numReel == 2){
      videoReel2 = actor[0].VideoReel2;
      if (videoReel2 != undefined && videoReel2 != ""){
        //$('#video-edit-reel-2').val(videoReel2);

        strVideo2 = getVideoEmbedHtml(videoReel2);
        strHtml = '<div style="display: inline-block;"><br>' + strVideo2 + '</div>';
  		}
    } else {
      videoReel3 = actor[0].VideoReel3;
      if (videoReel3 != undefined && videoReel3 != ""){
        //$('#video-edit-reel-3').val(videoReel3);
  			strVideo3 = getVideoEmbedHtml(videoReel3);
        strHtml = '<div style="display: inline-block;"><br>' + strVideo3 + '</div>';

  		}
    }

		//var strHtml = '<div style="display: inline-block;"><br>' + strVideo1 + strVideo2 + strVideo3 + '</div>';

		return new Handlebars.SafeString(strHtml);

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
  getFormattedTags: function(){
    var strTags = '<div class="grid-1-1 well">';

    var languageTags = ActorTags.find({"tagName": /.*LANGUAGES.*/},{sort: ["tagName", "asc"]}).fetch();
    var strLangTag = getTagHtml('Languages', languageTags);

    var instrumentsTag = ActorTags.find({"tagName": /.*INSTRUMENTS.*/},{sort: ["tagName", "asc"]}).fetch();
    var strInstrumentsTag = getTagHtml('Instruments', instrumentsTag);

    var vocalTag = ActorTags.find({"tagName": /.*VOCAL RANGE.*/},{sort: ["tagName", "asc"]}).fetch();
    var strVocalTag = getTagHtml('Vocal Range', vocalTag);

    var physicalTag = ActorTags.find({"tagName": /.*PHYSICAL.*/},{sort: ["tagName", "asc"]}).fetch();
    var strPhysicalTag = getTagHtml('Physical', physicalTag);

    var dialectsTag = ActorTags.find({"tagName": /.*DIALECTS.*/},{sort: ["tagName", "asc"]}).fetch();
    var strDialectsTag = getTagHtml('Dialects', dialectsTag);

    var trainingTag = ActorTags.find({"tagName": /.*TRAINING.*/},{sort: ["tagName", "asc"]}).fetch();
    var trainingTagStr = getTagHtml('Training', trainingTag);

    strTags = strLangTag + strInstrumentsTag + strVocalTag + strPhysicalTag + strDialectsTag + trainingTagStr + '</div>';
    return strTags;

	},
    makeRangeSlider: function(ageMin, ageMax){

            Meteor.defer(function() {

                import noUiSlider from '../../includes/nouislider.js';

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
                    step: 1,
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
                        valueMax.innerHTML = parseInt(values[handle]);
                    } else {
                        valueMin.innerHTML = parseInt(values[handle]);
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
			FirstName: $(e.target).find('[name=FirstName]').val(),
			LastName: $(e.target).find('[name=LastName]').val(),
			Email: $(e.target).find('[name=Email]').val(),
			Phone: $(e.target).find('[name=Phone]').val(),
      Website: $(e.target).find('[name=Website-Edit]').val(),
      Twitter: $(e.target).find('[name=Twitter-Edit]').val().replace('@',''),
      Instagram: $(e.target).find('[name=Instagram-Edit]').val().replace('@',''),
			Location: $('#location-multiselect-edit').val(),
      EthnicRegion: $('#ethnicity-multiselect-edit').val(),
      isSAGAFTRA: checkedSAGAFTRA,
      isEquity: checkedEquity,
      AgeRangeMin: ageMin,
      AgeRangeMax: ageMax,
      Notes: $('#actor-editable').html(),
      VideoReel1: $(e.target).find('[name=video-edit-reel-1]').val(),
      VideoReel2: $(e.target).find('[name=video-edit-reel-2]').val(),
      VideoReel3: $(e.target).find('[name=video-edit-reel-3]').val(),
      dateUpdated: new Date(),
			tags: checkedTags

		}

        Meteor.call('actorUpdate', actorId, actorProperties,
		 function(error) {
			if (error) {
				//display the error to the user
                MeteorisFlash.set('danger', error.message);
				throw Error(error.reason);
			} else {
				//Router.go('actorsPage', {_id: actorId});
                MeteorisFlash.set('success', 'Actor updated');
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
	'click .label-tags': function(e) {

		checkedTags = $('input:checkbox[name=tags]:checked').map(function() { return this.value; }).get();
		console.log('checked tags: ' + checkedTags);


		 $(e.target).find('[name=tags]').each(function () {
       var sThisVal = (this.checked ? $(this).val() : "");

  		});
	},
  'click .image-additional-headshots': function(e) {
		e.preventDefault();
		var headshotUrl = $(e.target).context.parentNode.id;

    //update profile picture
    $('#profile-picture-edit').attr("src", headshotUrl);


	},
	'click #upload-edit': function (e) {
        e.preventDefault();
        console.log('uploading image');
        Session.set('uploadProfilePicInitiated', true);

        $('#modal-actor-edit').css('z-index', 101);
        $('.modal-backdrop').css('z-index', 100);

        filepicker.pick(
        {
          mimetypes: ['image/gif','image/jpeg','image/png'],
          services: ['COMPUTER','DROPBOX','FACEBOOK','IMAGE_SEARCH','URL'],
          multiple: false
        },
        function(InkBlob){
          //var image = Images.findOne({userId:Meteor.userId()});

    			var actorId = Session.get('actorDetailId')

          //grab profile IMAGE_SEARCH
          var colActors = Actors.find({_id: actorId});
          var pic = colActors.fetch();

          var objProfilePic = { id: guid(), url: InkBlob.url};
          var profilePic = null;

          if (pic) {
            //test if array or flat record
            if (Array.isArray(pic[0].profile.image)){
              //replace first element in image array
      				pic[0].profile.image.unshift(objProfilePic);
              profilePic = pic[0].profile.image;
      			} else {
              //create new array, add first element and then new getElement
              var objFirstProfilePic = { id: guid(), url: pic[0].profile.image};
              profilePic = [objProfilePic];
      			}

            Actors.update( { _id: actorId }, { $set: { 'profile.image': profilePic, 'profile.updatedAt': new Date() }} );

          }

          //Actors.update( { _id: actorId }, { $set: { 'profile.image': InkBlob.url, 'profile.updatedAt': new Date() }} );

          //update profile picture
          $('#profile-picture-edit').attr("src", InkBlob.url);

        },
        function(FPError){
          if(FPError && FPError.code !== 101)
            alert(FPError.toString());
          }
        );
  },
  'click #upload-edit-new-headshot': function (e) {
        e.preventDefault();
        console.log('uploading image');
        Session.set('uploadProfilePicInitiated', true);

        $('#modal-actor-edit').css('z-index', 101);
        $('.modal-backdrop').css('z-index', 100);

        filepicker.pick(
        {
          mimetypes: ['image/gif','image/jpeg','image/png'],
          services: ['COMPUTER','DROPBOX','FACEBOOK','IMAGE_SEARCH','URL'],
          multiple: false
        },
        function(InkBlob){
          //var image = Images.findOne({userId:Meteor.userId()});

    			var actorId = Session.get('actorDetailId')
          var colActors = Actors.find({_id: actorId});
          var pic = colActors.fetch();

          var objProfilePic = { id: guid(), url: InkBlob.url};
          var profilePic = null;

          if (pic) {
            if (Array.isArray(pic[0].profile.image)){
      				pic[0].profile.image.push(objProfilePic);
              profilePic = pic[0].profile.image;
      			} else {
              //create new array, add first element and then new getElement
              var objFirstProfilePic = { id: guid(), url: pic[0].profile.image};
              profilePic = [objFirstProfilePic, objProfilePic];
      			}

            Actors.update( { _id: actorId }, { $set: { 'profile.image': profilePic, 'profile.updatedAt': new Date() }} );

          }

          //update profile picture
          $('#profile-picture-edit').attr("src", InkBlob.url);

        },
        function(FPError){
          if(FPError && FPError.code !== 101)
            alert(FPError.toString());
          }
        );
  },
  'click #actor-edit-tabs a': function (e) {
    e.preventDefault();
    $("#actor-edit-tabs > .active").next("li").find("a").tab("show");
    var selTab = e.target.parentNode.id;

    if (selTab == 'tab-edit-main-info'){
      //$('#main-info').attr("class", "active");
      $('#main-edit-info').show();
      $('#div-edit-video-reel').hide();
      $('#div-edit-notes').hide();
      $('#div-edit-special-skills').hide();
    } else if (selTab == 'tab-edit-video-reels'){
      //$('#special-skills-info').attr("class", "active");
      $('#main-edit-info').hide();
      $('#div-edit-video-reel').show();
      $('#div-edit-notes').hide();
      $('#div-edit-special-skills').hide();

    } else if (selTab == 'tab-edit-notes'){
      //$('#ethnicity-info').attr("class", "active");
      $('#main-edit-info').hide();
      $('#div-edit-video-reel').hide();
      $('#div-edit-special-skills').hide();
      $('#div-edit-notes').show();
    } else if (selTab == 'tab-edit-special-skills'){
      $('#main-edit-info').hide();
      $('#div-edit-video-reel').hide();
      $('#div-edit-special-skills').show();
      $('#div-edit-notes').hide();
    }
     else {
      return true;
    }

  },
  'change #video-edit-reel-1': function(e) {

    var videoSrc = $('#video-edit-reel-1').val();
    var strEmbedCode = null;

      if (videoSrc != undefined){
  			strEmbedCode = getVideoEmbedHtml(videoSrc);

  		} else {
  			return '';
  		}

      $('#video-edit-preview-1').html(strEmbedCode);
  },
  'change #video-edit-reel-2': function(e) {

    var videoSrc = $('#video-edit-reel-2').val();
    var strEmbedCode = null;

      if (videoSrc != undefined){
  			strEmbedCode = getVideoEmbedHtml(videoSrc);

  		} else {
  			return '';
  		}

      $('#video-edit-preview-2').html(strEmbedCode);
  },
  'change #video-edit-reel-3': function(e) {

    var videoSrc = $('#video-edit-reel-3').val();
    var strEmbedCode = null;

      if (videoSrc != undefined){
  			strEmbedCode = getVideoEmbedHtml(videoSrc);

  		} else {
  			return '';
  		}

      $('#video-edit-preview-3').html(strEmbedCode);
  },
  'click .find-names': function(e) {

    var str = $('#actor-editable').html()
    var re = /[A-Z]([a-z]+|\.)(?:\s+[A-Z]([a-z]+|\.))*(?:\s+[a-z][a-z\-]+){0,2}\s+[A-Z]([a-z]+|\.)/g;
    var found = str.match(re);

    console.log('found names: ' + found);

    var htmlBody = '';

    if(found.length > 0){

      for (i=0; i < found.length; i++){
        var arrName = found[i].split(' ');
        if (arrName.length > 2){
          var firstName = arrName[0] + ' ' + arrName[1];
          var lastName = arrName[2];
        } else {
          var firstName = arrName[0];
          var lastName = arrName[1];
        }

        //find actor in db
        var colActor = Actors.findOne({FirstName: firstName, LastName: lastName });
        if(colActor != undefined){
          htmlBody = htmlBody + '<div style="display:inline-block; margin: 5px; font-family:Helvetica Neue,Arial,sans-serif;">';
          htmlBody = htmlBody+ '<div style="font-size:12px;">Added: '+ colActor.dateCreated + '</div>';
          htmlBody = htmlBody+ '<div style="padding: 5px; text-transform: uppercase"><a href="{{hostName}}actors/actors_page/'+colActor._id+'">';
          htmlBody = htmlBody+  colActor.FirstName +'&nbsp;' + colActor.LastName + '</a></div><div><a href="{{hostName}}actors/actors_page/'+colActor._id+'">';
          htmlBody = htmlBody+ '<img id="profile-picture" style="-webkit-user-select: none; cursor: zoom-in;"';
          htmlBody = htmlBody          + 'src="https://process.filestackapi.com/resize=width:500,height:500,fit:crop/'+colActor.profile.image[0].url+'" width="150" height="150">';
          htmlBody = htmlBody        +'</a></div>';
          htmlBody = htmlBody+ '    <hr style="margin-top: 10px; margin-bottom: 10px; border: 1; border-top: 1px solid #BEC3CA">';
          htmlBody = htmlBody+ '    <span style="color: black; font-size: small;">';
          htmlBody = htmlBody+ '       <span style="color:#428bca;"><b>Watches: '+colActor.watches+'</b></span><br>';
          htmlBody = htmlBody+ '    	<span>Gender: '+colActor.Gender+'</span><br>';
          htmlBody = htmlBody+ '    	<span>Location: '+colActor.Location+'</span><br>';
          htmlBody = htmlBody+ '    	<span>Ethnicity: '+colActor.Ethnicity+'</span><br>';
          htmlBody = htmlBody+ '    	<span>Union Status: '+colActor.isSAG+' '+ colActor.isEquity+'</span><br>';
          htmlBody = htmlBody+ '    	<span>Age Range: '+colActor.AgeRangeMin+' - ' + colActor.AgeRangeMax+'</span><br>';
          htmlBody = htmlBody+ '    </span>';
          htmlBody = htmlBody+ '</div>';
          //htmlBody = htmlBody + '<div>'+firstName + ' ' + lastName + '<img src="'+colActor.profile.image[0].url+'"></img>'+'</div>'
        }


      }

      console.log('htmlBody = ' + htmlBody);
    }
  }


});
