
RewriteUrlsToFriendly = function(url) {
  return true;
}

CleanHTML = function(url, html) {


  var xmlString = html;
  parser = new DOMParser();
  doc = parser.parseFromString(xmlString, "text/html");


  var images = doc.getElementsByTagName('img');
  var links = doc.getElementsByTagName('link');
  var script = doc.getElementsByTagName('script');
  var aLinks = doc.getElementsByTagName('a');

  debugger;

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
