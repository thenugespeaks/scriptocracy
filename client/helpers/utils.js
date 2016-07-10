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

genderDDItems = function(){
    var strGenderMS = '<option value="M">Male</option>';
        strGenderMS = strGenderMS + '<option value="F">Female</option>';
        strGenderMS = strGenderMS + '<option value="T">Transgender</option>';

        return strGenderMS;

}

ethnicityDDItems = function(){
    var strEthnicityMS = '<optgroup label="Asian" class="group-1">';
        strEthnicityMS = strEthnicityMS + '<option value="East Asian">East Asian</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Chinese">--> Chinese</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Korean">--> Korean</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Japanese">--> Japanese</option>';
        strEthnicityMS = strEthnicityMS + '<option value="South Asian">South Asian</option>';
        strEthnicityMS = strEthnicityMS + '<option value="SouthEast Asian / Pacific Islander">SouthEast Asian / Pacific Islander</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Filipino">--> Filipino</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Hapa">--> Hapa</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Hawaiian">--> Hawaiian</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Vietnamese">--> Vietnamese</option>';
        strEthnicityMS = strEthnicityMS + '</optgroup>';

        strEthnicityMS = strEthnicityMS + '<optgroup label="Other Ethnicities" class="group-2"></optgroup>';
        strEthnicityMS = strEthnicityMS + '<option value="African American">African American</option>';
        strEthnicityMS = strEthnicityMS + '<option value="African Descent">African Descent</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Caucasian">Caucasian</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Hispanic">Hispanic</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Native American">Native American</option>';
        strEthnicityMS = strEthnicityMS + '<option value="Middle Eastern">Middle Eastern</option>';
        strEthnicityMS = strEthnicityMS + '<option value=">Ethnically Ambiguous / Mixed Race">Ethnically Ambiguous / Mixed Race</option>';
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

resetMultiSelect = function(msName){

    $('option', $(msName)).each(function(element) {

      $(this).removeAttr('selected').prop('selected', false);
      });

    $(':checkbox').each(function() {
        this.checked = false;
    });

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
    if (!(Meteor.loggingIn() || Meteor.user())) {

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

StyleStatus = function(obj) {

  var myScriptID = obj.scriptID;
  var oppStatus = obj.oppStatus;
  var statusText = "";
  var statusID = myScriptID + "-" + obj.oppID;
  var btnGroupHTML = "<div class='btn-group'>" +
    "<button data-toggle='dropdown' class='btn btn-default dropdown-toggle' style='line-height: 8px;'>" +
    "<span class='caret'></span></button>";

  var btnOptionsHTML =  "<ul class='dropdown-menu'>" +
    "<li><a href='#' id='"+statusID+"-Watching' class='statusID' name='statusID'>" +
      "<span class='label label-default'>Watching</span></a></li>" +
    "<li><a href='#' id='"+statusID+"-Accepted' class='statusID' name='statusID'>" +
      "<span class='label label-success'>Accepted</span></a></li>" +
    "<li><a href='#' id='"+statusID+"-Sent' class='statusID' name='statusID'>" +
      "<span class='label label-info'>Sent</span></a></li>" +
    "<li><a href='#' id='"+statusID+"-Rejected' class='statusID' name='statusID'>" +
      "<span class='label label-danger'>Rejected</span></a></li>" +
    "<li><a href='#' id='"+statusID+"-Ongoing' class='statusID' name='statusID'>" +
      "<span class='label label-warning'>Ongoing</a></span></li></ul></div>";

  if (oppStatus == "Watching"){
    statusText = "<button class='label label-default btn-flat' id='script-status'>" + oppStatus + "</button>";
    //statusText = "<button data-toggle='dropdown' class='btn btn-default dropdown-toggle'>" + oppStatus + " <span class='caret'></span></button>";

  }
  if (oppStatus == "Accepted"){
    statusText = "<button class='label label-success btn-flat' id='script-status'>" + oppStatus + "</button>";
  }
  if (oppStatus == "Sent"){
    statusText = "<button class='label label-info btn-flat' id='script-status'>" + oppStatus + "</button>";
  }
  if (oppStatus == "Rejected"){
    statusText = "<button class='label label-danger btn-flat' id='script-status'>" + oppStatus + "</button>";
  }
  if (oppStatus == "Ongoing"){
    statusText = "<button class='label label-warning btn-flat' id='script-status'>" + oppStatus + "</button>";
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

  var oppNote = '<a href="#" id="oppNotes-'+obj.oppID+'-'+obj.scriptID+'" data-type="textarea" \
  class="oppNotes" name="oppNotes" data-pk="1">'+obj.note+'</a>\
    <script>\
      $.fn.editable.defaults.mode = "inline";\
        $("#oppNotes-'+obj.oppID+'-'+obj.scriptID+'").editable({\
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
