
guid = function(){

  return s4() + s4() + '-' + s4() + '-' + s4() + '-' +
    s4() + '-' + s4() + s4() + s4();
};

//guid function depends on this function
 s4 = function() {
  return Math.floor((1 + Math.random()) * 0x10000)
    .toString(16)
    .substring(1);
};

smartTrim = function (str, length, delim, appendix) {

    if (str.length <= length) return str;

    var trimmedStr = str.substr(0, length+delim.length);

    var lastDelimIndex = trimmedStr.lastIndexOf(delim);
    if (lastDelimIndex >= 0) trimmedStr = trimmedStr.substr(0, lastDelimIndex);

    if (trimmedStr) trimmedStr += appendix;

    return '<a href="#" data-toggle="tooltip" data-placement="right" title="'+str+'">'+trimmedStr+'</a>';
};

getTagHtml = function(tagName, colTags){
  var strTag = '<div class="col-md-2"><h5>'+tagName+'</h5>';

  for (var i in colTags) {
    var arrTagName = colTags[i].tagName.toString().split(":");
    var strTag = strTag + '<div class="item"><input id="'+colTags[i]._id+'" type="checkbox" name="tags" class="vis-hidden new-post-tags" value="'+arrTagName[1]+'" />';
    var strTag = strTag + '<label class="label-tags" name="label-tags" for="'+colTags[i]._id+'">'+colTags[i].tagName+'</label></div>';
  }
  return strTag = strTag + '</div>'


}

getPicSuggestions = function(q, className){

    var url = "https://dialog.filepicker.io/api/path/Imagesearch%2F"+q+"?_cachebust=1467080358&format=info&js_session=%7B%22apikey%22:%22l5uQ3k7FQ5GoYCHyTdZV%22,%22mimetypes%22:%5B%22image%2F*%22%5D,%22persist%22:false,%22version%22:%22v2%22,%22storeLocation%22:null,%22storePath%22:null,%22storeContainer%22:null,%22storeAccess%22:%22private%22,%22storeRegion%22:null%7D";

    var imageHTML = "looking up suggestions...";
    var decodedImgSrc = "";

    Meteor.call('scrapeWebsite', url, function(error, results){

        if (error) {
            console.log("error: " + error);

        } else if (results.statusCode == 200){
            //console.log(results.content);
            var obj = JSON.parse(results.content);

            if (obj.contents.length == 0){
                imageHTML = "no suggestions found";
            } else {
                imageHTML = "";
            }

            for (i=0; i<obj.contents.length; i++){
                //loop through and build html SafeString

              arrImgSrc = obj.contents[i].link_path.split('/');
              imgSrc = arrImgSrc[4];

              decodedImgSrc = decodeURIComponent(imgSrc);
              decodedImgSrc = decodeURIComponent(decodedImgSrc);

                tempHTML = '<a href="#" id="image-suggestion-'+i+'" class="image-suggestion"><img height="75px" class="cover-xs" src='+decodedImgSrc+'></a>';
                imageHTML = imageHTML + tempHTML;
            }
            if (imageHTML != undefined){
                $(className).html("<h3>Suggestions</h3>" + imageHTML);
            }

        }

    });

}

getTwitterContent = function(url){

    console.log('inside getTwitterContent');
    console.log('getting url: ' + url);

    Meteor.call('scrapeWebsite', url, function(error, results){

        if (error) {
            console.log("error: " + error);

        } else if (results.statusCode == 200){
            console.log(results.content);
            return results;
        }

    });

}

getVideoEmbedHtml = function (videoSrc) {
  var videoUrl = null;
  var videoId = null;
  var strEmbedCode = null;

  videoId = videoSrc.match(/\/([^\/]+)\/?$/)[1];

    if(videoSrc.includes("youtube") || videoSrc.includes("youtu.be")){

      videoUrl = "https://www.youtube.com/embed/" + videoId + "?rel=0";
      strEmbedCode = '<div style="padding:0 0 0 17%;position:relative;"><iframe id="video-preview-1" width="250" src="'+videoUrl+'" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe></div>';

    } else if (videoSrc.includes("vimeo")) {

      videoUrl = "https://player.vimeo.com/video/" + videoId;
      //strEmbedCode = '<div style="padding:38% 0 0 0;position:relative;"><iframe src="'+videoUrl+'" style="position:absolute;top:0;left:0;width:100%;height:100%;" frameborder="0" webkitallowfullscreen mozallowfullscreen allowfullscreen></iframe></div><script src="https://player.vimeo.com/api/player.js"></script>';
      //strEmbedCode = '<div style="display: inline-block;"><br>' + videoSrc + '</div>';
      strEmbedCode = '<div style="padding:0 0 0 17%;position:relative;"><iframe id="video-preview-1" width="250" src="'+videoUrl+'" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe></div><script src="https://player.vimeo.com/api/player.js"></script>';

    }

    return strEmbedCode;

}

getDevice = function () {

 var strDevice = '';

 if (navigator.userAgent.match(/Android/i)){
     strDevice = 'Android';
 } else if (navigator.userAgent.match(/BlackBerry/i)){
     strDevice = 'Blackberry';
 } else if (navigator.userAgent.match(/Opera Mini/i)){
     strDevice = 'Opera';
 } else if (navigator.userAgent.match(/iPhone|iPad|iPod/i)){
     strDevice = 'iOS';
 } else if (navigator.userAgent.match(/IEMobile/i)){
     strDevice = 'Windows Mobile';
 } else {
     strDevice = 'Desktop';
 }
    return strDevice;
}

getBrowserType = function () {
    var strBrowser = '';
    if((navigator.userAgent.indexOf("Opera") || navigator.userAgent.indexOf('OPR')) != -1 )
    {
        strBrowser = 'Opera';
    }
    else if(navigator.userAgent.indexOf("Chrome") != -1 )
    {
        strBrowser = 'Chrome';
    }
    else if(navigator.userAgent.indexOf("Safari") != -1)
    {
        strBrowser = 'Safari';
    }
    else if(navigator.userAgent.indexOf("Firefox") != -1 )
    {
         strBrowser = 'Firefox';
    }
    else if((navigator.userAgent.indexOf("MSIE") != -1 ) || (!!document.documentMode == true )) //IF IE > 10
    {
      strBrowser = 'IE';
    }
    else
    {
       strBrowser = 'unknown';
    }
    return strBrowser;
};

sortSelect = function (select, attr, order) {

    if(attr === 'text'){
        if(order === 'asc'){
            $(select).html($(select).children('option').sort(function (x, y) {
                return $(x).text().toUpperCase() < $(y).text().toUpperCase() ? -1 : 1;
            }));
            $(select).get(0).selectedIndex = 0;

        }// end asc
        if(order === 'desc'){
            $(select).html($(select).children('option').sort(function (y, x) {
                return $(x).text().toUpperCase() < $(y).text().toUpperCase() ? -1 : 1;
            }));
            $(select).get(0).selectedIndex = 0;

        }// end desc
    }

};

scrippetsTagsDDItems = function(){

    var strOppTagsMS = "";

    var strOppTagsMS = '<option value="antoganist">antoganist</option>';
    strOppTagsMS = strOppTagsMS + '<option value="character">character</option>';
    strOppTagsMS = strOppTagsMS + '<option value="beginnings">beginnings</option>';
    strOppTagsMS = strOppTagsMS + '<option value="dialogue">dialogue</option>';
    strOppTagsMS = strOppTagsMS + '<option value="endings">endings</option>';
    strOppTagsMS = strOppTagsMS + '<option value="first-draft">first-draft</option>';
    strOppTagsMS = strOppTagsMS + '<option value="middle">middle</option>';
    strOppTagsMS = strOppTagsMS + '<option value="outlining">outlining</option>';
    strOppTagsMS = strOppTagsMS + '<option value="pitch">pitch</option>';
    strOppTagsMS = strOppTagsMS + '<option value="plot">plot</option>';
    strOppTagsMS = strOppTagsMS + '<option value="protagonist">protagonist</option>';
    strOppTagsMS = strOppTagsMS + '<option value="process">process</option>';
    strOppTagsMS = strOppTagsMS + '<option value="rewrite">rewrite</option>';
    strOppTagsMS = strOppTagsMS + '<option value="story-ideas">story-ideas</option>';
    strOppTagsMS = strOppTagsMS + '<option value="structure">structure</option>';
    strOppTagsMS = strOppTagsMS + '<option value="theme">theme</option>';
    strOppTagsMS = strOppTagsMS + '<option value="tips-tricks">tips-tricks</option>';
    strOppTagsMS = strOppTagsMS + '<option value="writing-exercise">writing-exercise</option>';

    return strOppTagsMS;

}

oppTagsDDItems = function(){

    var strOppTagsMS = "";

    var strOppTagsMS = '<option value="African American">African American</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Asian American">Asian American</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Agent Submissions">Agent Submissions</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Blackburn Prize Nominators">Blackburn Prize Nominators</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Comedy">Comedy</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Commissions">Commissions</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Conferences & Festivals">Conferences & Festivals</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Devised">Devised</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Disabilities">Disabilities</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Drama">Drama</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Electronic Submissions">Electronic Submissions</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Fee">Fee</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Fellowship">Fellowship</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Full Length">Full Length</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Grants">Grants</option>';
    strOppTagsMS = strOppTagsMS + '<option value="International">International</option>';
    strOppTagsMS = strOppTagsMS + '<option value="LGBT">LGBT</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Men">Men</option>';
    strOppTagsMS = strOppTagsMS + '<option value="MFA programs">MFA programs</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Musicals">Musicals</option>';
    strOppTagsMS = strOppTagsMS + '<option value="NNPN Member">NNPN Member</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Native Voices">Native Voices</option>';
    strOppTagsMS = strOppTagsMS + '<option value="No Fee">No Fee</option>';
    strOppTagsMS = strOppTagsMS + '<option value="One Act">One Act</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Prize">Prize</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Publishing">Publishing</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Reading Series">Reading Series</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Residency">Residency</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Retreat">Retreat</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Schools and Training">Schools and Training</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Screenplay">Screenplay</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Studios & Production Co">Studios & Production Co</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Television">Television</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Ten Minute Plays">Ten Minute Plays</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Theatres & Venues">Theatres & Venues</option>';
    strOppTagsMS = strOppTagsMS + '<option value="University Programs">University Programs</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Women">Women</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Workshop">Workshop</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Writers Group">Writers Group</option>';
    strOppTagsMS = strOppTagsMS + '<option value="Writers of Color">Writers of Color</option>';

    return strOppTagsMS;

}

genderDDItems = function(){
    var strGenderMS = '<option value="M">Male</option>';
        strGenderMS = strGenderMS + '<option value="F">Female</option>';
        strGenderMS = strGenderMS + '<option value="T">Transgender</option>';

        return strGenderMS;

}

getLocationCount = function (locCount) {
    if (locCount > 0) {
        return ' ('+locCount+')';
    } else {
        return '';
    }
}

ethnicityDDItems = function(){
    var strEthnicityMS = '<optgroup label="Asian" class="group-1">';
        strEthnicityMS = strEthnicityMS + '<option value="East Asian">East Asian</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Chinese">- Chinese</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Korean">- Korean</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Japanese">- Japanese</option>';
        strEthnicityMS = strEthnicityMS + '<option value="South Asian">South Asian</option>';
        strEthnicityMS = strEthnicityMS + '<option value="SouthEast Asian / Pacific Islander">SouthEast Asian / Pacific Islander</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Cambodian">- Cambodian</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Filipino">- Filipino</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Hapa">- Hapa</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Hawaiian">- Hawaiian</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Vietnamese">- Vietnamese</option>';
        strEthnicityMS = strEthnicityMS + '</optgroup>';

        strEthnicityMS = strEthnicityMS + '<optgroup label="Other Ethnicities" class="group-2"></optgroup>';
        strEthnicityMS = strEthnicityMS + '<option value="African American">African American</option>';
        strEthnicityMS = strEthnicityMS + '<option value="African Descent">African Descent</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Caucasian">Caucasian</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Hispanic">Latino/Hispanic</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Native American">Native American</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Middle Eastern">Middle Eastern</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Ethnically Ambiguous / Mixed Race">Ethnically Ambiguous / Mixed Race</option>';
        return strEthnicityMS;

}

locationDDItems = function(){

    var strLocationMS = '<optgroup label="Popular Cities" class="group-1">';
        strLocationMS = strLocationMS + '<option value="New York">New York</option>';
        strLocationMS = strLocationMS + '<option value="Chicago">Chicago</option>';
        strLocationMS = strLocationMS + '<option value="Boston">Boston</option>';
        strLocationMS = strLocationMS + '<option value="Los Angeles">Los Angeles</option>';
        strLocationMS = strLocationMS + '<option value="Minneapolis">Minneapolis</option>';
        strLocationMS = strLocationMS + '<option value="San Francisco">San Francisco</option>';
        strLocationMS = strLocationMS + '</optgroup>';
        strLocationMS = strLocationMS + '<optgroup label="Other Cities" class="group-2">';
        strLocationMS = strLocationMS + '<option value="Alabama">Alabama</option>';
        strLocationMS = strLocationMS + '<option value="Alaska">Alaska</option>';
        strLocationMS = strLocationMS + '<option value="Arizona">Arizona</option>';
        strLocationMS = strLocationMS + '<option value="Arkansas">Arkansas</option>';
        strLocationMS = strLocationMS + '<option value="California">California</option>';
        strLocationMS = strLocationMS + '<option value="Colorado">Colorado</option>';
        strLocationMS = strLocationMS + '<option value="Connecticut">Connecticut</option>';
        strLocationMS = strLocationMS + '<option value="Delaware">Delaware</option>';
        strLocationMS = strLocationMS + '<option value="Washington, D.C">Washington, D.C</option>';
        strLocationMS = strLocationMS + '<option value="Florida">Florida</option>';
        strLocationMS = strLocationMS + '<option value="Georgia">Georgia</option>';
        strLocationMS = strLocationMS + '<option value="Hawaii">Hawaii</option>';
        strLocationMS = strLocationMS + '<option value="Idaho">Idaho</option>';
        strLocationMS = strLocationMS + '<option value="Illinois">Illinois</option>';
        strLocationMS = strLocationMS + '<option value="Indiana">Indiana</option>';
        strLocationMS = strLocationMS + '<option value="Iowa">Iowa</option>';
        strLocationMS = strLocationMS + '<option value="Kansas">Kansas</option>';
        strLocationMS = strLocationMS + '<option value="Kentucky">Kentucky</option>';
        strLocationMS = strLocationMS + '<option value="Louisiana">Louisiana</option>';
        strLocationMS = strLocationMS + '<option value="Maine">Maine</option>';
        strLocationMS = strLocationMS + '<option value="Maryland">Maryland</option>';
        strLocationMS = strLocationMS + '<option value="Massachusetts">Massachusetts</option>';
        strLocationMS = strLocationMS + '<option value="Michigan">Michigan</option>';
        strLocationMS = strLocationMS + '<option value="Minnesota">Minnesota</option>';
        strLocationMS = strLocationMS + '<option value="Mississippi">Mississippi</option>';
        strLocationMS = strLocationMS + '<option value="Missouri">Missouri</option>';
        strLocationMS = strLocationMS + '<option value="Montana">Montana</option>';
        strLocationMS = strLocationMS + '<option value="Nebraska">Nebraska</option>';
        strLocationMS = strLocationMS + '<option value="Nevada">Nevada</option>';
        strLocationMS = strLocationMS + '<option value="New Hampshire">New Hampshire</option>';
        strLocationMS = strLocationMS + '<option value="New Jersey">New Jersey</option>';
        strLocationMS = strLocationMS + '<option value="New Mexico">New Mexico</option>';
        strLocationMS = strLocationMS + '<option value="North Carolina">North Carolina</option>';
        strLocationMS = strLocationMS + '<option value="North Dakota">North Dakota</option>';
        strLocationMS = strLocationMS + '<option value="Ohio">Ohio</option>';
        strLocationMS = strLocationMS + '<option value="Oklahoma">Oklahoma</option>';
        strLocationMS = strLocationMS + '<option value="Oregon">Oregon</option>';
        strLocationMS = strLocationMS + '<option value="Pennsylvania">Pennsylvania</option>';
        strLocationMS = strLocationMS + '<option value="Rhode Island">Rhode Island</option>';
        strLocationMS = strLocationMS + '<option value="South Carolina">South Carolina</option>';
        strLocationMS = strLocationMS + '<option value="South Dakota">South Dakota</option>';
        strLocationMS = strLocationMS + '<option value="Tennessee">Tennessee</option>';
        strLocationMS = strLocationMS + '<option value="Texas">Texas</option>';
        strLocationMS = strLocationMS + '<option value="Utah">Utah</option>';
        strLocationMS = strLocationMS + '<option value="Vermont">Vermont</option>';
        strLocationMS = strLocationMS + '<option value="Virginia">Virginia</option>';
        strLocationMS = strLocationMS + '<option value="Washington">Washington</option>';
        strLocationMS = strLocationMS + '<option value="West Virginia">West Virginia</option>';
        strLocationMS = strLocationMS + '<option value="Wisconsin">Wisconsin</option>';
        strLocationMS = strLocationMS + '<option value="Wyoming">Wyoming</option>';
        strLocationMS = strLocationMS + '</optgroup>';
        strLocationMS = strLocationMS + '<optgroup label="International Cities" class="group-3">';
        strLocationMS = strLocationMS + '<option value="Canada">Canada</option>';
        strLocationMS = strLocationMS + '<option value="United Kingdom">United Kingdom</option>';
        strLocationMS = strLocationMS + '<option value="Australia">Australia</option>';
        strLocationMS = strLocationMS + '<option value="Edinburgh, Scotland">Edinburgh, Scotland</option>';
        strLocationMS = strLocationMS + '<option value="New Zealand">New Zealand</option>';
        strLocationMS = strLocationMS + '<option value="Scotland">Scotland</option>';
        strLocationMS = strLocationMS + '</optgroup>';

        return strLocationMS;

}

actorTagsDDItems = function(){
    var strActorTagsMS;
    strActorTagsMS = strActorTagsMS + '<option value="Drivers License">Drivers License</option>';
    strActorTagsMS = strActorTagsMS + '<option value="New Play Readings">New Play Readings</option>';
    strActorTagsMS = strActorTagsMS + '<option value="On Camera">On Camera</option>';
    strActorTagsMS = strActorTagsMS + '<option value="Sings">Sings</option>';

    strActorTagsMS = strActorTagsMS + '<optgroup label="DIALECTS" class="group-1">';
    strActorTagsMS = strActorTagsMS + '<option value="DIALECTS: Australian">Australian</option>';
    strActorTagsMS = strActorTagsMS + '<option value="DIALECTS: Boston">Boston</option>';
    strActorTagsMS = strActorTagsMS + '<option value="DIALECTS: Canadian">Canadian</option>';
    strActorTagsMS = strActorTagsMS + '<option value="DIALECTS: Cockney">Cockney</option>';
    strActorTagsMS = strActorTagsMS + '<option value="DIALECTS: French">French</option>';
    strActorTagsMS = strActorTagsMS + '<option value="DIALECTS: German">German</option>';
    strActorTagsMS = strActorTagsMS + '<option value="DIALECTS: Irish">Irish</option>';
    strActorTagsMS = strActorTagsMS + '<option value="DIALECTS: Minnesota">Minnesota</option>';
    strActorTagsMS = strActorTagsMS + '<option value="DIALECTS: Scottish">Scottish</option>';
    strActorTagsMS = strActorTagsMS + '<option value="DIALECTS: Southern">Southern</option>';
    strActorTagsMS = strActorTagsMS + '<option value="DIALECTS: Standard British">Standard British</option>';
    strActorTagsMS = strActorTagsMS + '</optgroup>';

    strActorTagsMS = strActorTagsMS + '<optgroup label="INSTRUMENTS" class="group-2">';
    strActorTagsMS = strActorTagsMS + '<option value="INSTRUMENTS: Cello">Cello</option>';
    strActorTagsMS = strActorTagsMS + '<option value="INSTRUMENTS: Guitar">Guitar</option>';
    strActorTagsMS = strActorTagsMS + '<option value="INSTRUMENTS: Harmonica">Harmonica</option>';
    strActorTagsMS = strActorTagsMS + '<option value="INSTRUMENTS: Percussion">Percussion</option>';
    strActorTagsMS = strActorTagsMS + '<option value="INSTRUMENTS: Piano">Piano</option>';
    strActorTagsMS = strActorTagsMS + '<option value="INSTRUMENTS: Trombone">Trombone</option>';
    strActorTagsMS = strActorTagsMS + '<option value="INSTRUMENTS: Ukelele">Ukelele</option>';
    strActorTagsMS = strActorTagsMS + '</optgroup>';

    strActorTagsMS = strActorTagsMS + '<optgroup label="LANGUAGES" class="group-3">';
    strActorTagsMS = strActorTagsMS + '<option value="LANGUAGES: ASL">ASL</option>';
    strActorTagsMS = strActorTagsMS + '<option value="LANGUAGES: Chinese">Chinese</option>';
    strActorTagsMS = strActorTagsMS + '<option value="LANGUAGES: French">French</option>';
    strActorTagsMS = strActorTagsMS + '<option value="LANGUAGES: German">German</option>';
    strActorTagsMS = strActorTagsMS + '<option value="LANGUAGES: Korean">Korean</option>';
    strActorTagsMS = strActorTagsMS + '<option value="LANGUAGES: Mandarin">Mandarin</option>';
    strActorTagsMS = strActorTagsMS + '<option value="LANGUAGES: Spanish">Spanish</option>';
    strActorTagsMS = strActorTagsMS + '<option value="LANGUAGES: Tagalog">Tagalog</option>';
    strActorTagsMS = strActorTagsMS + '</optgroup>';

    strActorTagsMS = strActorTagsMS + '<optgroup label="PHYSICAL" class="group-4">';
    strActorTagsMS = strActorTagsMS + '<option value="PHYSICAL: Acrobatics">Acrobatics</option>';
    strActorTagsMS = strActorTagsMS + '<option value="PHYSICAL: Aerial">Aerial</option>';
    strActorTagsMS = strActorTagsMS + '<option value="PHYSICAL: Ballroom Dance">Ballroom Dance</option>';
    strActorTagsMS = strActorTagsMS + '<option value="PHYSICAL: Fencing">Fencing</option>';
    strActorTagsMS = strActorTagsMS + '<option value="PHYSICAL: Gun handling">Gun handling</option>';
    strActorTagsMS = strActorTagsMS + '<option value="PHYSICAL: Gymnastics">Gymnastics</option>';
    strActorTagsMS = strActorTagsMS + '<option value="PHYSICAL: Horseback Riding">Horseback Riding</option>';
    strActorTagsMS = strActorTagsMS + '<option value="PHYSICAL: Jazz Dance">Jazz Dance</option>';
    strActorTagsMS = strActorTagsMS + '<option value="PHYSICAL: Kickboxing">Kickboxing</option>';
    strActorTagsMS = strActorTagsMS + '<option value="PHYSICAL: Parkour">Parkour</option>';
    strActorTagsMS = strActorTagsMS + '<option value="PHYSICAL: Stage Combat">Stage Combat</option>';
    strActorTagsMS = strActorTagsMS + '<option value="PHYSICAL: Stuntwork">Stuntwork</option>';
    strActorTagsMS = strActorTagsMS + '<option value="PHYSICAL: Swing Dance">Swing Dance</option>';
    strActorTagsMS = strActorTagsMS + '<option value="PHYSICAL: Tap">Tap</option>';
    strActorTagsMS = strActorTagsMS + '<option value="PHYSICAL: Yoga">Yoga</option>';
    strActorTagsMS = strActorTagsMS + '</optgroup>';

    strActorTagsMS = strActorTagsMS + '<optgroup label="TRAINING" class="group-4">';
    strActorTagsMS = strActorTagsMS + '<option value="TRAINING: Commercial">Commercial</option>';
    strActorTagsMS = strActorTagsMS + '<option value="TRAINING: Improv">Improv</option>';
    strActorTagsMS = strActorTagsMS + '<option value="TRAINING: Shakespeare">Shakespeare</option>';
    strActorTagsMS = strActorTagsMS + '</optgroup>';

    strActorTagsMS = strActorTagsMS + '<optgroup label="VOCAL RANGE" class="group-4">';
    strActorTagsMS = strActorTagsMS + '<option value="VOCAL RANGE: Alto">Alto</option>';
    strActorTagsMS = strActorTagsMS + '<option value="VOCAL RANGE: Baritone">Baritone</option>';
    strActorTagsMS = strActorTagsMS + '<option value="VOCAL RANGE: Bass">Bass</option>';
    strActorTagsMS = strActorTagsMS + '<option value="VOCAL RANGE: Belter">Belter</option>';
    strActorTagsMS = strActorTagsMS + '<option value="VOCAL RANGE: Contralto">Contralto</option>';
    strActorTagsMS = strActorTagsMS + '<option value="VOCAL RANGE: Countertenor">Countertenor</option>';
    strActorTagsMS = strActorTagsMS + '<option value="VOCAL RANGE: Mezzo-Soprano">Mezzo-Soprano</option>';
    strActorTagsMS = strActorTagsMS + '<option value="VOCAL RANGE: Soprano">Soprano</option>';
    strActorTagsMS = strActorTagsMS + '<option value="VOCAL RANGE: Tenor">Tenor</option>';
    strActorTagsMS = strActorTagsMS + '</optgroup>';

    return strActorTagsMS;

}

resetMultiSelect = function(msName){

    $('option', $(msName)).each(function(element) {

      $(this).removeAttr('selected').prop('selected', false);
      });

    $(':checkbox').each(function() {
        this.checked = false;
    });

    // $(msName).multiselect('refresh');
    // $(msName).multiselect('destroy');

}

extractImgSrc = function(imgHTML){
    srcWithQuotes = imgHTML.match(/src\=([^\s]*)\s/)[1],
    src = srcWithQuotes.substring(1, srcWithQuotes.length - 1);
    return src;
}

RewriteUrlsToFriendly = function(url) {
  return true;
}

isLoggedIn = function(){

    if (!(Meteor.loggingIn() || Meteor.user() == null)) {
          return false;
        }
        else return true;
}

isLoggedInServerSide = function(){
    if (!(Meteor.loggingIn() || Meteor.user())) {
          Route.go('usersLogin');
        }
        else return true;
}

 eliminateDupeScriptIds = function(arr) {
  var i,
      len=arr.length,
      out=[],
      obj={};

  for (i=0;i<len;i++) {
    obj[arr[i].scriptID]=0;
  }
  for (i in obj) {
    out.push(i);
  }
  return out;
}

hasCasting = function() {

    var hasCasting =  false;
    hasCasting = Meteor.users.findOne({_id: Meteor.userId()}).profile.hasCasting;

    if (hasCasting == true) {
        return true;
    } else { return false;}
}

hasWriting = function() {

    var hasWriting =  false;
    hasWriting = Meteor.users.findOne({_id: Meteor.userId()}).profile.hasWriting;

    if (hasWriting == true) {
        return true;
    } else { return false;}
}

getScriptStatusDateText = function (obj) {

    var strDateState = 'statused ';

    if (obj.oppStatus == 'Watching') {
        strDateState = 'watched '
        strStatusDate = obj.oppDateStarted;
    }
    else if (obj.oppStatus == 'Sent') {
        strDateState = 'sent '
        strStatusDate = obj.oppDateSent;
    }
    else if (obj.oppStatus == 'Accepted') {
        strDateState = 'accepted '
        strStatusDate = obj.oppDateAccepted;
    }
    else if (obj.oppStatus == 'Rejected') {
        strDateState = 'rejected '
        strStatusDate = obj.oppDateRejected;
    }
    return strDateState + ' ' + moment(strStatusDate).fromNow() + ' (' + moment(strStatusDate).format('MM/DD/YYYY') + ')';
}

getDeadlineClass = function (deadline) {
    var now = new Date();
    var strClass = '';
    if (deadline >= now ){
        strClass = 'deadline-future';
    } else if (deadline < now ){
        strClass = 'deadline-past';
    }
    return strClass;
}

StyleStatus = function(obj) {

  var myScriptID = obj.scriptID;
  var oppStatus = obj.oppStatus;
  var statusText = "";
  var statusID = myScriptID + "~" + obj.oppID;

  var btnGroupHTML = "<div class='btn-group'>" +
    "<button data-toggle='dropdown' class='btn btn-default dropdown-toggle' style='line-height: 8px;'>" +
    "<span class='caret'></span></button>";

  var btnOptionsHTML =  "<ul class='dropdown-menu'>" +
    "<li><a href='#' id='"+statusID+"~Watching' class='statusID' name='statusID'>" +
        "<span class='label label-default script-status-item'>Watching</span></a></li>" +
    "<li><a href='#' id='"+statusID+"~Sent' class='statusID' name='statusID'>" +
        "<span class='label label-info script-status-item'>Sent</span></a></li>" +
    "<li><a href='#' id='"+statusID+"~SemiFinalist' class='statusID' name='statusID'>" +
        "<span class='label status-semi-finalist script-status-item'>Semi-Finalist</a></span></li>" +
    "<li><a href='#' id='"+statusID+"~Finalist' class='statusID' name='statusID'>" +
      "<span class='label label-warning script-status-item'>Finalist</a></span></li>" +
      "<li><a href='#' id='"+statusID+"~Accepted' class='statusID' name='statusID'>" +
        "<span class='label label-success script-status-item'>Accepted</span></a></li>" +
    "<li><a href='#' id='"+statusID+"~Rejected' class='statusID' name='statusID'>" +
        "<span class='label label-danger script-status-item'>Rejected</span></a></li>" +

      "</ul></div>";

  if (oppStatus == "Watching"){
    statusText = "<button class='label label-default btn-flat' id='script-status'>" + oppStatus + "</button>";
  }
  if (oppStatus == "Sent"){
    statusText = "<button class='label label-info btn-flat' id='script-status'>" + oppStatus + "</button>";
  }
  if (oppStatus == "Semi-Finalist"){
    statusText = "<button class='label status-semi-finalist btn-flat' id='script-status'>" + oppStatus + "</button>";
  }
  if (oppStatus == "Finalist"){
    statusText = "<button class='label label-warning btn-flat' id='script-status'>" + oppStatus + "</button>";
  }
  if (oppStatus == "Accepted"){
    statusText = "<button class='label label-success btn-flat' id='script-status'>" + oppStatus + "</button>";
  }
  if (oppStatus == "Rejected"){
    statusText = "<button class='label label-danger btn-flat' id='script-status'>" + oppStatus + "</button>";
  }

  //console.log("styleStatus() " + statusText);

  return btnGroupHTML + statusText + btnOptionsHTML;

}

StyleCastingStatus = function(obj) {

  var myScriptID = obj.scriptID;
  var actorStatus = obj.actorStatus;
  var statusText = "";
  var statusID = myScriptID + "-" + obj.actorID;
  var btnGroupHTML = "<div class='btn-group'>" +
    "<button data-toggle='dropdown' class='btn btn-default dropdown-toggle' style='line-height: 8px;'>" +
    "<span class='caret'></span></button>";

  var btnOptionsHTML =  "<ul class='dropdown-menu'>" +
    "<li><a href='#' id='"+statusID+"-Watching' class='statusID' name='statusID'>" +
      "<span class='label label-default'>Watching</span></a></li>" +
    "<li><a href='#' id='"+statusID+"-Cast' class='statusID' name='statusID'>" +
      "<span class='label label-success'>Cast</span></a></li>" +
    "<li><a href='#' id='"+statusID+"-Offered' class='statusID' name='statusID'>" +
      "<span class='label label-info'>Offered</span></a></li>" +
    "<li><a href='#' id='"+statusID+"-Declined' class='statusID' name='statusID'>" +
      "<span class='label label-danger'>Declined/Unavailable</span></a></li>" +
    "<li><a href='#' id='"+statusID+"-Hold' class='statusID' name='statusID'>" +
      "<span class='label label-warning'>Hold</a></span></li></ul></div>";

  if (actorStatus == "Watching"){
    statusText = "<button class='label label-default btn-flat' id='script-status'>" + actorStatus + "</button>";
    //statusText = "<button data-toggle='dropdown' class='btn btn-default dropdown-toggle'>" + oppStatus + " <span class='caret'></span></button>";

  }
  if (actorStatus == "Cast"){
    statusText = "<button class='label label-success btn-flat' id='script-status'>" + actorStatus + "</button>";
  }
  if (actorStatus == "Offered"){
    statusText = "<button class='label label-info btn-flat' id='script-status'>" + actorStatus + "</button>";
  }
  if (actorStatus == "Declined/Unavailable"){
    statusText = "<button class='label label-danger btn-flat' id='script-status'>" + actorStatus + "</button>";
  }
  if (actorStatus == "Hold"){
    statusText = "<button class='label label-warning btn-flat' id='script-status'>" + actorStatus + "</button>";
  }

  //console.log("styleStatus() " + statusText);

  return btnGroupHTML + statusText + btnOptionsHTML;

}

GetNoteComponent = function(obj) {

  var oppNote = '<a href="#" id="oppNotes~'+obj.oppID+'~'+obj.scriptID+'" data-type="textarea" \
  class="oppNotes" name="oppNotes" data-pk="1">'+obj.note+'</a>\
    <script>\
      $.fn.editable.defaults.mode = "inline";\
        $("#oppNotes~'+obj.oppID+'~'+obj.scriptID+'").editable({\
            url: "/post",\
            title: "Enter comments",\
            rows: 10\
        });\
    </script>';

    return oppNote;
}

CleanHTML = function(url, html) {


  var xmlString = html;
  parser = new DOMParser();
  doc = parser.parseFromString(xmlString, "text/html");


  var images = doc.getElementsByTagName('img');
  var links = doc.getElementsByTagName('link');
  var script = doc.getElementsByTagName('script');
  var aLinks = doc.getElementsByTagName('a');


  //get base url
  var arrUrl = url.split('/');

  if (arrUrl.length >3){
    //this doesn't seem to consistently work
   //url = url.match(/^.*\/|\.[^.]*$/).toString();
    url = arrUrl[0] + '//' + arrUrl[2];
  }

  var baseUrl;

  if (url.substring((url.length-1), url.length) == '/'){
    baseUrl = url = url.substring(0, (url.length-1));
  } else { baseUrl = url;}


  var imgSrc = "";

  parser2 = new DOMParser();


  //convert image relative urls to absolute
  for (i=0; i< images.length; i++) {

    if (images.length > 0){

      imgSrc = images[i].outerHTML;
      var strMPreserve = imgSrc.match(/src="([^">]+)/g);
      strM = strMPreserve.toString().replace('src="','');

      if (strM.substring(strM, 1) == '/'){
        strM = strM.substring(1,strM.length);
      }

      /*
      var arrUrl = url.split('/');

      if (arrUrl.length >3){

        strM = 'src="'+url.match(/^.*\/|\.[^.]*$/).toString() + strM + '"';
      } else {

        strM = 'src="'+url + '/'+strM + '"';

      }
      */
      strM = 'src="'+baseUrl + '/'+strM + '"';

      imgSrc = imgSrc.replace(strMPreserve.toString(), strM);
      images[i].outerHTML = imgSrc;

    }
  }


  //convert <a> relative urls to absolute
  for (i=0; i< aLinks.length; i++) {

    aHTML = aLinks[i].outerHTML;
    var strMPreserve = aHTML.match(/href="([^">]+)/g);
    strM = strMPreserve.toString().replace('href="','');

    if (strM.substring(strM, 1) == '/'){
      strM = strM.substring(1,strM.length);
    }

    strM = 'href="'+baseUrl + '/'+strM + '"';


    aHTML = aHTML.replace(strMPreserve.toString(), strM);
    aLinks[i].outerHTML = aHTML;

  }

  //convert LINKS relative urls to absolute
  for (i=0; i< links.length; i++) {

    aHTML = links[i].outerHTML;
    var strMPreserve = aHTML.match(/href="([^">]+)/g);
    strM = strMPreserve.toString().replace('href="','');

    if (strM.substring(strM, 1) == '/'){
      strM = strM.substring(1,strM.length);
    }

    strM = 'href="'+baseUrl + '/'+strM + '"';

    aHTML = aHTML.replace(strMPreserve.toString(), strM);
    links[i].outerHTML = aHTML;

  }


  //convert SCRIPT relative urls to absolute
  for (i=0; i< script.length; i++) {

    aHTML = script[i].outerHTML;
    var strMPreserve = aHTML.match(/src="([^">]+)/g);

    if (strMPreserve != null) {
      strM = strMPreserve.toString().replace('src="','');

      if (strM.substring(strM, 1) == '/'){
        strM = strM.substring(1,strM.length);
      }

      strM = 'src="'+ baseUrl + '/'+strM;

      aHTML = aHTML.replace(strMPreserve.toString(), strM);

      script[i].outerHTML = aHTML;

    }


  }
  return doc.body.innerHTML.replace('<!doctype html>','');
}
