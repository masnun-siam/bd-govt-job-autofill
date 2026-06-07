// ============================================================
// District and Upazila data
// ============================================================

const DISTRICTS = [
  { code: "26", name: "Bagerhat" },
  { code: "64", name: "Bandarban" },
  { code: "32", name: "Barguna" },
  { code: "29", name: "Barishal" },
  { code: "30", name: "Bhola" },
  { code: "10", name: "Bogura" },
  { code: "54", name: "Brahmanbaria" },
  { code: "56", name: "Chandpur" },
  { code: "13", name: "Chapai Nawabganj" },
  { code: "60", name: "Chattogram" },
  { code: "19", name: "Chuadanga" },
  { code: "61", name: "Cox`s Bazar" },
  { code: "55", name: "Cumilla" },
  { code: "40", name: "Dhaka" },
  { code: "3", name: "Dinajpur" },
  { code: "45", name: "Faridpur" },
  { code: "59", name: "Feni" },
  { code: "8", name: "Gaibandha" },
  { code: "41", name: "Gazipur" },
  { code: "47", name: "Gopalganj" },
  { code: "53", name: "Habiganj" },
  { code: "36", name: "Jamalpur" },
  { code: "23", name: "Jashore" },
  { code: "28", name: "Jhalakathi" },
  { code: "20", name: "Jhenaidah" },
  { code: "9", name: "Joypurhat" },
  { code: "62", name: "Khagrachhari" },
  { code: "25", name: "Khulna" },
  { code: "38", name: "Kishoreganj" },
  { code: "7", name: "Kurigram" },
  { code: "17", name: "Kushtia" },
  { code: "57", name: "Lakshmipur" },
  { code: "5", name: "Lalmonirhat" },
  { code: "48", name: "Madaripur" },
  { code: "21", name: "Magura" },
  { code: "39", name: "Manikganj" },
  { code: "18", name: "Meherpur" },
  { code: "52", name: "Moulvibazar" },
  { code: "44", name: "Munshiganj" },
  { code: "34", name: "Mymensingh" },
  { code: "11", name: "Naogaon" },
  { code: "22", name: "Narail" },
  { code: "43", name: "Narayanganj" },
  { code: "42", name: "Narsingdi" },
  { code: "12", name: "Natore" },
  { code: "33", name: "Netrokona" },
  { code: "4", name: "Nilphamari" },
  { code: "58", name: "Noakhali" },
  { code: "16", name: "Pabna" },
  { code: "1", name: "Panchagarh" },
  { code: "31", name: "Patuakhali" },
  { code: "27", name: "Pirojpur" },
  { code: "46", name: "Rajbari" },
  { code: "14", name: "Rajshahi" },
  { code: "63", name: "Rangamati" },
  { code: "6", name: "Rangpur" },
  { code: "24", name: "Satkhira" },
  { code: "49", name: "Shariatpur" },
  { code: "35", name: "Sherpur" },
  { code: "15", name: "Sirajganj" },
  { code: "50", name: "Sunamganj" },
  { code: "51", name: "Sylhet" },
  { code: "37", name: "Tangail" },
  { code: "2", name: "Thakurgaon" },
];

const ALL_UPAZILAS = [
  { dist_code: "23", dist_name: "Jashore", thana_code: "155", thana_name: "Abhay Nagar" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "299", thana_name: "Adabor" },
  { dist_code: "10", dist_name: "Bogura", thana_code: "65", thana_name: "Adamdighi" },
  { dist_code: "5", dist_name: "Lalmonirhat", thana_code: "30", thana_name: "Aditmari" },
  { dist_code: "29", dist_name: "Barishal", thana_code: "204", thana_name: "Agailihara" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "300", thana_name: "Airport" },
  { dist_code: "53", dist_name: "Habiganj", thana_code: "436", thana_name: "Ajmiriganj" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "561", thana_name: "Akbar Shah" },
  { dist_code: "54", dist_name: "Brahmanbaria", thana_code: "444", thana_name: "Akhaura" },
  { dist_code: "9", dist_name: "Joypurhat", thana_code: "60", thana_name: "Akkelpur" },
  { dist_code: "19", dist_name: "Chuadanga", thana_code: "138", thana_name: "Alamdanga" },
  { dist_code: "45", dist_name: "Faridpur", thana_code: "377", thana_name: "Alfadanga" },
  { dist_code: "64", dist_name: "Bandarban", thana_code: "547", thana_name: "Alikadam" },
  { dist_code: "32", dist_name: "Barguna", thana_code: "228", thana_name: "Amtali" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "496", thana_name: "Anowara" },
  { dist_code: "43", dist_name: "Narayanganj", thana_code: "366", thana_name: "Araihazar" },
  { dist_code: "54", dist_name: "Brahmanbaria", thana_code: "445", thana_name: "Ashuganj" },
  { dist_code: "24", dist_name: "Satkhira", thana_code: "163", thana_name: "Assasuni" },
  { dist_code: "16", dist_name: "Pabna", thana_code: "120", thana_name: "Atgharia" },
  { dist_code: "33", dist_name: "Netrokona", thana_code: "233", thana_name: "Atpara" },
  { dist_code: "11", dist_name: "Naogaon", thana_code: "77", thana_name: "Atrai" },
  { dist_code: "1", dist_name: "Panchagarh", thana_code: "1", thana_name: "Atwari" },
  { dist_code: "38", dist_name: "Kishoreganj", thana_code: "279", thana_name: "Austagram" },
  { dist_code: "29", dist_name: "Barishal", thana_code: "205", thana_name: "Babuganj" },
  { dist_code: "11", dist_name: "Naogaon", thana_code: "78", thana_name: "Badalgachhi" },
  { dist_code: "6", dist_name: "Rangpur", thana_code: "35", thana_name: "Badarganj" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "301", thana_name: "Badda" },
  { dist_code: "63", dist_name: "Rangamati", thana_code: "537", thana_name: "Bagaichhari" },
  { dist_code: "12", dist_name: "Natore", thana_code: "88", thana_name: "Bagati Para" },
  { dist_code: "26", dist_name: "Bagerhat", thana_code: "184", thana_name: "Bagerhat Sadar" },
  { dist_code: "14", dist_name: "Rajshahi", thana_code: "99", thana_name: "Bagha" },
  { dist_code: "23", dist_name: "Jashore", thana_code: "156", thana_name: "Bagherpara" },
  { dist_code: "14", dist_name: "Rajshahi", thana_code: "100", thana_name: "Baghmara" },
  { dist_code: "53", dist_name: "Habiganj", thana_code: "437", thana_name: "Bahubal" },
  { dist_code: "38", dist_name: "Kishoreganj", thana_code: "280", thana_name: "Bajitpur" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "497", thana_name: "Bakalia" },
  { dist_code: "29", dist_name: "Barishal", thana_code: "206", thana_name: "Bakerganj" },
  { dist_code: "36", dist_name: "Jamalpur", thana_code: "260", thana_name: "Bakshiganj" },
  { dist_code: "51", dist_name: "Sylhet", thana_code: "417", thana_name: "Balaganj" },
  { dist_code: "2", dist_name: "Thakurgaon", thana_code: "6", thana_name: "Baliadangi" },
  { dist_code: "46", dist_name: "Rajbari", thana_code: "386", thana_name: "Baliakandi" },
  { dist_code: "32", dist_name: "Barguna", thana_code: "229", thana_name: "Bamna" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "302", thana_name: "Banani" },
  { dist_code: "29", dist_name: "Barishal", thana_code: "207", thana_name: "Banari Para" },
  { dist_code: "54", dist_name: "Brahmanbaria", thana_code: "446", thana_name: "Banchharampur" },
  { dist_code: "43", dist_name: "Narayanganj", thana_code: "367", thana_name: "Bandar" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "498", thana_name: "Bandar(Chitt. Port)" },
  { dist_code: "64", dist_name: "Bandarban", thana_code: "548", thana_name: "Bandarban Sadar" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "303", thana_name: "Bangshal" },
  { dist_code: "53", dist_name: "Habiganj", thana_code: "438", thana_name: "Baniachung" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "499", thana_name: "Banshkhali" },
  { dist_code: "12", dist_name: "Natore", thana_code: "89", thana_name: "Baraigram" },
  { dist_code: "52", dist_name: "Moulvibazar", thana_code: "429", thana_name: "Baralekha" },
  { dist_code: "32", dist_name: "Barguna", thana_code: "230", thana_name: "Barguna Sadar" },
  { dist_code: "33", dist_name: "Netrokona", thana_code: "234", thana_name: "Barhatta" },
  { dist_code: "29", dist_name: "Barishal", thana_code: "208", thana_name: "Barishal Sadar (Kotwali)" },
  { dist_code: "63", dist_name: "Rangamati", thana_code: "538", thana_name: "Barkal" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "452", thana_name: "Barura" },
  { dist_code: "37", dist_name: "Tangail", thana_code: "267", thana_name: "Basail" },
  { dist_code: "25", dist_name: "Khulna", thana_code: "170", thana_name: "Batiaghata" },
  { dist_code: "31", dist_name: "Patuakhali", thana_code: "221", thana_name: "Bauphal" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "500", thana_name: "Bayejid Bostami" },
  { dist_code: "51", dist_name: "Sylhet", thana_code: "418", thana_name: "Beanibazar" },
  { dist_code: "58", dist_name: "Noakhali", thana_code: "481", thana_name: "Begumganj" },
  { dist_code: "42", dist_name: "Narsingdi", thana_code: "360", thana_name: "Belabo" },
  { dist_code: "63", dist_name: "Rangamati", thana_code: "539", thana_name: "Belaichhari" },
  { dist_code: "15", dist_name: "Sirajganj", thana_code: "111", thana_name: "Belkuchi" },
  { dist_code: "16", dist_name: "Pabna", thana_code: "121", thana_name: "Bera" },
  { dist_code: "32", dist_name: "Barguna", thana_code: "231", thana_name: "Betagi" },
  { dist_code: "49", dist_name: "Shariatpur", thana_code: "400", thana_name: "Bhaderganj" },
  { dist_code: "38", dist_name: "Kishoreganj", thana_code: "281", thana_name: "Bhairab" },
  { dist_code: "34", dist_name: "Mymensingh", thana_code: "243", thana_name: "Bhalukha" },
  { dist_code: "27", dist_name: "Pirojpur", thana_code: "193", thana_name: "Bhandaria" },
  { dist_code: "45", dist_name: "Faridpur", thana_code: "378", thana_name: "Bhanga" },
  { dist_code: "16", dist_name: "Pabna", thana_code: "122", thana_name: "Bhangura" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "304", thana_name: "Bhashantek" },
  { dist_code: "17", dist_name: "Kushtia", thana_code: "129", thana_name: "Bheramara" },
  { dist_code: "30", dist_name: "Bhola", thana_code: "214", thana_name: "Bhola Sadar" },
  { dist_code: "13", dist_name: "Chapai Nawabganj", thana_code: "94", thana_name: "Bholahat" },
  { dist_code: "37", dist_name: "Tangail", thana_code: "268", thana_name: "Bhuapur" },
  { dist_code: "7", dist_name: "Kurigram", thana_code: "43", thana_name: "Bhurungamari" },
  { dist_code: "54", dist_name: "Brahmanbaria", thana_code: "565", thana_name: "Bijoynagar" },
  { dist_code: "3", dist_name: "Dinajpur", thana_code: "11", thana_name: "Biral" },
  { dist_code: "3", dist_name: "Dinajpur", thana_code: "12", thana_name: "Birampur" },
  { dist_code: "3", dist_name: "Dinajpur", thana_code: "13", thana_name: "Birganj" },
  { dist_code: "50", dist_name: "Sunamganj", thana_code: "406", thana_name: "Bishwambarpur" },
  { dist_code: "51", dist_name: "Sylhet", thana_code: "419", thana_name: "Bishwanath" },
  { dist_code: "14", dist_name: "Rajshahi", thana_code: "101", thana_name: "Boalia (Sadar)" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "501", thana_name: "Boalkhali" },
  { dist_code: "45", dist_name: "Faridpur", thana_code: "379", thana_name: "Boalmari" },
  { dist_code: "3", dist_name: "Dinajpur", thana_code: "14", thana_name: "Bochaganj" },
  { dist_code: "1", dist_name: "Panchagarh", thana_code: "2", thana_name: "Boda" },
  { dist_code: "10", dist_name: "Bogura", thana_code: "66", thana_name: "Bogura Sadar" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "453", thana_name: "Brahaman Para" },
  { dist_code: "54", dist_name: "Brahmanbaria", thana_code: "447", thana_name: "Brahmanbaria Sadar" },
  { dist_code: "30", dist_name: "Bhola", thana_code: "215", thana_name: "Burhanuddin" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "454", thana_name: "Burichang" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "305", thana_name: "Cantonment" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "306", thana_name: "Chackbazar" },
  { dist_code: "61", dist_name: "Cox`s Bazar", thana_code: "521", thana_name: "Chakaria" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "502", thana_name: "Chandanish" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "503", thana_name: "Chandgaon" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "455", thana_name: "Chandina" },
  { dist_code: "56", dist_name: "Chandpur", thana_code: "468", thana_name: "Chandpur Sadar" },
  { dist_code: "45", dist_name: "Faridpur", thana_code: "380", thana_name: "Char Bhadrasan" },
  { dist_code: "30", dist_name: "Bhola", thana_code: "216", thana_name: "Char Fasson" },
  { dist_code: "7", dist_name: "Kurigram", thana_code: "44", thana_name: "Char Rajibpur" },
  { dist_code: "14", dist_name: "Rajshahi", thana_code: "102", thana_name: "Charghat" },
  { dist_code: "58", dist_name: "Noakhali", thana_code: "482", thana_name: "Chatkhil" },
  { dist_code: "16", dist_name: "Pabna", thana_code: "123", thana_name: "Chatmohar" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "456", thana_name: "Chauddagram" },
  { dist_code: "15", dist_name: "Sirajganj", thana_code: "112", thana_name: "Chauhali" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "562", thana_name: "Chawkbazar" },
  { dist_code: "59", dist_name: "Feni", thana_code: "490", thana_name: "Chhagalnayian" },
  { dist_code: "50", dist_name: "Sunamganj", thana_code: "407", thana_name: "Chhatak" },
  { dist_code: "7", dist_name: "Kurigram", thana_code: "45", thana_name: "Chilmari" },
  { dist_code: "3", dist_name: "Dinajpur", thana_code: "15", thana_name: "Chirirbandar" },
  { dist_code: "26", dist_name: "Bagerhat", thana_code: "185", thana_name: "Chitalmari" },
  { dist_code: "23", dist_name: "Jashore", thana_code: "157", thana_name: "Chowghacha" },
  { dist_code: "19", dist_name: "Chuadanga", thana_code: "139", thana_name: "Chuadanga Sadar" },
  { dist_code: "53", dist_name: "Habiganj", thana_code: "439", thana_name: "Chunarughat" },
  { dist_code: "58", dist_name: "Noakhali", thana_code: "483", thana_name: "Companiganj" },
  { dist_code: "51", dist_name: "Sylhet", thana_code: "420", thana_name: "Companiganj" },
  { dist_code: "61", dist_name: "Cox`s Bazar", thana_code: "522", thana_name: "Cox`s Bazar Sadar" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "457", thana_name: "Cumilla Sadar" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "458", thana_name: "Cumilla Sadar South" },
  { dist_code: "25", dist_name: "Khulna", thana_code: "171", thana_name: "Dacope" },
  { dist_code: "59", dist_name: "Feni", thana_code: "491", thana_name: "Daganbhuyian" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "307", thana_name: "Dakshin Khan" },
  { dist_code: "51", dist_name: "Sylhet", thana_code: "427", thana_name: "Dakshin Surma" },
  { dist_code: "49", dist_name: "Shariatpur", thana_code: "401", thana_name: "Damudya" },
  { dist_code: "19", dist_name: "Chuadanga", thana_code: "140", thana_name: "Damurhuda" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "308", thana_name: "Darus-Salam" },
  { dist_code: "31", dist_name: "Patuakhali", thana_code: "222", thana_name: "Dashmina" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "459", thana_name: "Daudkandi" },
  { dist_code: "30", dist_name: "Bhola", thana_code: "217", thana_name: "Daulatkhan" },
  { dist_code: "17", dist_name: "Kushtia", thana_code: "130", thana_name: "Daulatpur" },
  { dist_code: "25", dist_name: "Khulna", thana_code: "172", thana_name: "Daulatpur" },
  { dist_code: "39", dist_name: "Manikganj", thana_code: "292", thana_name: "Daulatpur" },
  { dist_code: "24", dist_name: "Satkhira", thana_code: "164", thana_name: "Debhata" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "460", thana_name: "Debidwar" },
  { dist_code: "1", dist_name: "Panchagarh", thana_code: "3", thana_name: "Debiganj" },
  { dist_code: "37", dist_name: "Tangail", thana_code: "269", thana_name: "Delduar" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "309", thana_name: "Demra" },
  { dist_code: "50", dist_name: "Sunamganj", thana_code: "409", thana_name: "Derai" },
  { dist_code: "36", dist_name: "Jamalpur", thana_code: "261", thana_name: "Dewanganj" },
  { dist_code: "11", dist_name: "Naogaon", thana_code: "79", thana_name: "Dhamoirhat" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "310", thana_name: "Dhamrai" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "311", thana_name: "Dhanmondi" },
  { dist_code: "50", dist_name: "Sunamganj", thana_code: "410", thana_name: "Dharmapasha" },
  { dist_code: "34", dist_name: "Mymensingh", thana_code: "244", thana_name: "Dhobaura" },
  { dist_code: "37", dist_name: "Tangail", thana_code: "270", thana_name: "Dhonbari" },
  { dist_code: "10", dist_name: "Bogura", thana_code: "67", thana_name: "Dhunat" },
  { dist_code: "10", dist_name: "Bogura", thana_code: "68", thana_name: "Dhupchanchia" },
  { dist_code: "25", dist_name: "Khulna", thana_code: "173", thana_name: "Dighala" },
  { dist_code: "62", dist_name: "Khagrachhari", thana_code: "529", thana_name: "Dighinala" },
  { dist_code: "4", dist_name: "Nilphamari", thana_code: "24", thana_name: "Dimla" },
  { dist_code: "3", dist_name: "Dinajpur", thana_code: "16", thana_name: "Dinajpur Sadar" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "312", thana_name: "Dohar" },
  { dist_code: "4", dist_name: "Nilphamari", thana_code: "25", thana_name: "Domar" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "504", thana_name: "Double Mooring" },
  { dist_code: "50", dist_name: "Sunamganj", thana_code: "411", thana_name: "Dowarabazar" },
  { dist_code: "31", dist_name: "Patuakhali", thana_code: "223", thana_name: "Dumki" },
  { dist_code: "25", dist_name: "Khulna", thana_code: "174", thana_name: "Dumuria" },
  { dist_code: "14", dist_name: "Rajshahi", thana_code: "103", thana_name: "Durgapur" },
  { dist_code: "33", dist_name: "Netrokona", thana_code: "235", thana_name: "Durgapur" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "564", thana_name: "EPZ" },
  { dist_code: "26", dist_name: "Bagerhat", thana_code: "186", thana_name: "Fakirhat" },
  { dist_code: "56", dist_name: "Chandpur", thana_code: "469", thana_name: "Faridganj" },
  { dist_code: "16", dist_name: "Pabna", thana_code: "124", thana_name: "Faridpur" },
  { dist_code: "45", dist_name: "Faridpur", thana_code: "381", thana_name: "Faridpur Sadar" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "505", thana_name: "Fatikchhari" },
  { dist_code: "51", dist_name: "Sylhet", thana_code: "421", thana_name: "Fenchuganj" },
  { dist_code: "59", dist_name: "Feni", thana_code: "492", thana_name: "Feni Sadar" },
  { dist_code: "3", dist_name: "Dinajpur", thana_code: "17", thana_name: "Fulbari" },
  { dist_code: "34", dist_name: "Mymensingh", thana_code: "245", thana_name: "Fulbaria" },
  { dist_code: "8", dist_name: "Gaibandha", thana_code: "53", thana_name: "Fulchhari" },
  { dist_code: "59", dist_name: "Feni", thana_code: "493", thana_name: "Fulgazi" },
  { dist_code: "10", dist_name: "Bogura", thana_code: "69", thana_name: "Gabtali" },
  { dist_code: "34", dist_name: "Mymensingh", thana_code: "246", thana_name: "Gaffargaon" },
  { dist_code: "8", dist_name: "Gaibandha", thana_code: "54", thana_name: "Gaibanda Sadar" },
  { dist_code: "31", dist_name: "Patuakhali", thana_code: "224", thana_name: "Galachipa" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "313", thana_name: "Gandaria" },
  { dist_code: "6", dist_name: "Rangpur", thana_code: "36", thana_name: "Gangachara" },
  { dist_code: "18", dist_name: "Meherpur", thana_code: "135", thana_name: "Gangni" },
  { dist_code: "34", dist_name: "Mymensingh", thana_code: "247", thana_name: "Gauripur" },
  { dist_code: "29", dist_name: "Barishal", thana_code: "209", thana_name: "Gaurnadi" },
  { dist_code: "44", dist_name: "Munshiganj", thana_code: "371", thana_name: "Gazaria" },
  { dist_code: "41", dist_name: "Gazipur", thana_code: "354", thana_name: "Gazipur Sadar" },
  { dist_code: "37", dist_name: "Tangail", thana_code: "271", thana_name: "Ghatail" },
  { dist_code: "39", dist_name: "Manikganj", thana_code: "293", thana_name: "Ghior" },
  { dist_code: "3", dist_name: "Dinajpur", thana_code: "18", thana_name: "Ghoraghat" },
  { dist_code: "46", dist_name: "Rajbari", thana_code: "387", thana_name: "Goalanda" },
  { dist_code: "8", dist_name: "Gaibandha", thana_code: "55", thana_name: "Gobidaganj" },
  { dist_code: "14", dist_name: "Rajshahi", thana_code: "104", thana_name: "Godagari" },
  { dist_code: "51", dist_name: "Sylhet", thana_code: "422", thana_name: "Golapganj" },
  { dist_code: "13", dist_name: "Chapai Nawabganj", thana_code: "95", thana_name: "Gomastapur" },
  { dist_code: "47", dist_name: "Gopalganj", thana_code: "391", thana_name: "Gopalganj Sadar" },
  { dist_code: "37", dist_name: "Tangail", thana_code: "272", thana_name: "Gopalpur" },
  { dist_code: "49", dist_name: "Shariatpur", thana_code: "402", thana_name: "Gosairhat" },
  { dist_code: "51", dist_name: "Sylhet", thana_code: "423", thana_name: "Gowainghat" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "314", thana_name: "Gulshan" },
  { dist_code: "12", dist_name: "Natore", thana_code: "90", thana_name: "Gurudaspur" },
  { dist_code: "53", dist_name: "Habiganj", thana_code: "440", thana_name: "Habiganj Sadar" },
  { dist_code: "56", dist_name: "Chandpur", thana_code: "470", thana_name: "Haim Char" },
  { dist_code: "56", dist_name: "Chandpur", thana_code: "471", thana_name: "Hajiganj" },
  { dist_code: "3", dist_name: "Dinajpur", thana_code: "19", thana_name: "Hakimpur" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "506", thana_name: "Halishahar" },
  { dist_code: "34", dist_name: "Mymensingh", thana_code: "248", thana_name: "Haluaghat" },
  { dist_code: "20", dist_name: "Jhenaidah", thana_code: "142", thana_name: "Harinakunda" },
  { dist_code: "2", dist_name: "Thakurgaon", thana_code: "7", thana_name: "Haripur" },
  { dist_code: "39", dist_name: "Manikganj", thana_code: "294", thana_name: "Harirampur" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "507", thana_name: "Hathazari" },
  { dist_code: "5", dist_name: "Lalmonirhat", thana_code: "31", thana_name: "Hatibanda" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "315", thana_name: "Hatirjheel" },
  { dist_code: "58", dist_name: "Noakhali", thana_code: "484", thana_name: "Hatiya" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "316", thana_name: "Hazaribhag" },
  { dist_code: "29", dist_name: "Barishal", thana_code: "210", thana_name: "Hizla" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "461", thana_name: "Homna" },
  { dist_code: "38", dist_name: "Kishoreganj", thana_code: "282", thana_name: "Hossenpur" },
  { dist_code: "27", dist_name: "Pirojpur", thana_code: "199", thana_name: "Indurkani" },
  { dist_code: "16", dist_name: "Pabna", thana_code: "125", thana_name: "Ishwardi" },
  { dist_code: "34", dist_name: "Mymensingh", thana_code: "249", thana_name: "Ishwarganj" },
  { dist_code: "36", dist_name: "Jamalpur", thana_code: "262", thana_name: "Islampur" },
  { dist_code: "38", dist_name: "Kishoreganj", thana_code: "283", thana_name: "Itna" },
  { dist_code: "50", dist_name: "Sunamganj", thana_code: "412", thana_name: "Jagannatpur" },
  { dist_code: "51", dist_name: "Sylhet", thana_code: "424", thana_name: "Jaintapur" },
  { dist_code: "4", dist_name: "Nilphamari", thana_code: "26", thana_name: "Jaldhaka" },
  { dist_code: "50", dist_name: "Sunamganj", thana_code: "413", thana_name: "Jamalganj" },
  { dist_code: "36", dist_name: "Jamalpur", thana_code: "263", thana_name: "Jamalpur Sadar" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "317", thana_name: "Jattrabari" },
  { dist_code: "28", dist_name: "Jhalakathi", thana_code: "200", thana_name: "Jhalakathi Sadar" },
  { dist_code: "20", dist_name: "Jhenaidah", thana_code: "143", thana_name: "Jhenaidaha Sadar" },
  { dist_code: "35", dist_name: "Sherpur", thana_code: "255", thana_name: "Jhenaigati" },
  { dist_code: "23", dist_name: "Jashore", thana_code: "158", thana_name: "Jhikargacha" },
  { dist_code: "19", dist_name: "Chuadanga", thana_code: "141", thana_name: "Jiban Nagar" },
  { dist_code: "9", dist_name: "Joypurhat", thana_code: "61", thana_name: "Joypurhat Sadar" },
  { dist_code: "63", dist_name: "Rangamati", thana_code: "540", thana_name: "Juraichhari" },
  { dist_code: "52", dist_name: "Moulvibazar", thana_code: "430", thana_name: "Juri" },
  { dist_code: "26", dist_name: "Bagerhat", thana_code: "187", thana_name: "Kachua" },
  { dist_code: "56", dist_name: "Chandpur", thana_code: "472", thana_name: "Kachua" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "318", thana_name: "Kadamtoli" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "319", thana_name: "Kafrul" },
  { dist_code: "10", dist_name: "Bogura", thana_code: "70", thana_name: "Kahaloo" },
  { dist_code: "3", dist_name: "Dinajpur", thana_code: "20", thana_name: "Kaharole" },
  { dist_code: "31", dist_name: "Patuakhali", thana_code: "225", thana_name: "Kala Para" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "320", thana_name: "Kalabagan" },
  { dist_code: "9", dist_name: "Joypurhat", thana_code: "62", thana_name: "Kalai" },
  { dist_code: "24", dist_name: "Satkhira", thana_code: "165", thana_name: "Kalaroa" },
  { dist_code: "22", dist_name: "Narail", thana_code: "152", thana_name: "Kalia" },
  { dist_code: "41", dist_name: "Gazipur", thana_code: "355", thana_name: "Kaliakair" },
  { dist_code: "41", dist_name: "Gazipur", thana_code: "356", thana_name: "Kaliganj" },
  { dist_code: "24", dist_name: "Satkhira", thana_code: "166", thana_name: "Kaliganj" },
  { dist_code: "5", dist_name: "Lalmonirhat", thana_code: "32", thana_name: "Kaliganj" },
  { dist_code: "20", dist_name: "Jhenaidah", thana_code: "144", thana_name: "Kaliganj" },
  { dist_code: "37", dist_name: "Tangail", thana_code: "273", thana_name: "Kalihati" },
  { dist_code: "48", dist_name: "Madaripur", thana_code: "396", thana_name: "Kalkini" },
  { dist_code: "33", dist_name: "Netrokona", thana_code: "236", thana_name: "Kalmakanda" },
  { dist_code: "46", dist_name: "Rajbari", thana_code: "388", thana_name: "Kalukhali" },
  { dist_code: "52", dist_name: "Moulvibazar", thana_code: "431", thana_name: "Kamalganj" },
  { dist_code: "15", dist_name: "Sirajganj", thana_code: "113", thana_name: "Kamarkhanda" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "321", thana_name: "Kamrangir Char" },
  { dist_code: "51", dist_name: "Sylhet", thana_code: "425", thana_name: "Kanaighat" },
  { dist_code: "28", dist_name: "Jhalakathi", thana_code: "201", thana_name: "Kanthalia" },
  { dist_code: "41", dist_name: "Gazipur", thana_code: "357", thana_name: "Kapasia" },
  { dist_code: "63", dist_name: "Rangamati", thana_code: "541", thana_name: "Kaptai" },
  { dist_code: "38", dist_name: "Kishoreganj", thana_code: "284", thana_name: "Karimganj" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "508", thana_name: "Karnafuli" },
  { dist_code: "54", dist_name: "Brahmanbaria", thana_code: "448", thana_name: "Kasba" },
  { dist_code: "47", dist_name: "Gopalganj", thana_code: "392", thana_name: "Kashiani" },
  { dist_code: "38", dist_name: "Kishoreganj", thana_code: "285", thana_name: "Katiadi" },
  { dist_code: "6", dist_name: "Rangpur", thana_code: "37", thana_name: "Kaunia" },
  { dist_code: "27", dist_name: "Pirojpur", thana_code: "194", thana_name: "Kawkhali" },
  { dist_code: "63", dist_name: "Rangamati", thana_code: "542", thana_name: "Kawkhali (Betbunia)" },
  { dist_code: "15", dist_name: "Sirajganj", thana_code: "114", thana_name: "Kazipur" },
  { dist_code: "33", dist_name: "Netrokona", thana_code: "237", thana_name: "Kendua" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "322", thana_name: "Keraniganj Model" },
  { dist_code: "23", dist_name: "Jashore", thana_code: "159", thana_name: "Keshabpur" },
  { dist_code: "62", dist_name: "Khagrachhari", thana_code: "530", thana_name: "Khagrachhari Sadar" },
  { dist_code: "33", dist_name: "Netrokona", thana_code: "238", thana_name: "Khaliajuri" },
  { dist_code: "25", dist_name: "Khulna", thana_code: "175", thana_name: "Khalishpur" },
  { dist_code: "25", dist_name: "Khulna", thana_code: "176", thana_name: "Khan Jahan Ali" },
  { dist_code: "3", dist_name: "Dinajpur", thana_code: "21", thana_name: "Khansama" },
  { dist_code: "9", dist_name: "Joypurhat", thana_code: "63", thana_name: "Khetlal" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "323", thana_name: "Khilgaon" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "324", thana_name: "Khilkhet" },
  { dist_code: "17", dist_name: "Kushtia", thana_code: "131", thana_name: "Khoksa" },
  { dist_code: "25", dist_name: "Khulna", thana_code: "177", thana_name: "Khulna Sadar" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "509", thana_name: "Khulshi" },
  { dist_code: "4", dist_name: "Nilphamari", thana_code: "27", thana_name: "Kishoreganj " },
  { dist_code: "38", dist_name: "Kishoreganj", thana_code: "286", thana_name: "Kishoreganj Sadar" },
  { dist_code: "58", dist_name: "Noakhali", thana_code: "485", thana_name: "Kobirhat" },
  { dist_code: "57", dist_name: "Lakshmipur", thana_code: "476", thana_name: "Komol Nogor" },
  { dist_code: "47", dist_name: "Gopalganj", thana_code: "393", thana_name: "Kotalipara" },
  { dist_code: "20", dist_name: "Jhenaidah", thana_code: "145", thana_name: "Kotchandpur" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "510", thana_name: "Kotwali" },
  { dist_code: "23", dist_name: "Jashore", thana_code: "160", thana_name: "Kotwali" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "325", thana_name: "Kotwali" },
  { dist_code: "25", dist_name: "Khulna", thana_code: "178", thana_name: "Koyra" },
  { dist_code: "52", dist_name: "Moulvibazar", thana_code: "432", thana_name: "Kulaura" },
  { dist_code: "38", dist_name: "Kishoreganj", thana_code: "287", thana_name: "Kuliar Char" },
  { dist_code: "17", dist_name: "Kushtia", thana_code: "132", thana_name: "Kumarkhali" },
  { dist_code: "7", dist_name: "Kurigram", thana_code: "46", thana_name: "Kurigram Sadar" },
  { dist_code: "17", dist_name: "Kushtia", thana_code: "133", thana_name: "Kushtia Sadar" },
  { dist_code: "61", dist_name: "Cox`s Bazar", thana_code: "523", thana_name: "Kutubdia" },
  { dist_code: "53", dist_name: "Habiganj", thana_code: "441", thana_name: "Lakhai" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "462", thana_name: "Laksam" },
  { dist_code: "62", dist_name: "Khagrachhari", thana_code: "531", thana_name: "Lakshmichhari" },
  { dist_code: "57", dist_name: "Lakshmipur", thana_code: "477", thana_name: "Lakshmipur Sadar" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "326", thana_name: "Lalbag" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "566", thana_name: "Lalmai" },
  { dist_code: "30", dist_name: "Bhola", thana_code: "218", thana_name: "Lalmohan" },
  { dist_code: "5", dist_name: "Lalmonirhat", thana_code: "33", thana_name: "Lalmonirhat Sadar" },
  { dist_code: "12", dist_name: "Natore", thana_code: "91", thana_name: "Lalpur" },
  { dist_code: "64", dist_name: "Bandarban", thana_code: "549", thana_name: "Lama" },
  { dist_code: "63", dist_name: "Rangamati", thana_code: "543", thana_name: "Langadu" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "511", thana_name: "Lohagara" },
  { dist_code: "22", dist_name: "Narail", thana_code: "153", thana_name: "Lohagara" },
  { dist_code: "44", dist_name: "Munshiganj", thana_code: "372", thana_name: "Louhajang" },
  { dist_code: "33", dist_name: "Netrokona", thana_code: "239", thana_name: "Madan" },
  { dist_code: "36", dist_name: "Jamalpur", thana_code: "264", thana_name: "Madarganj" },
  { dist_code: "48", dist_name: "Madaripur", thana_code: "397", thana_name: "Madaripur Sadar" },
  { dist_code: "53", dist_name: "Habiganj", thana_code: "442", thana_name: "Madhabpur" },
  { dist_code: "37", dist_name: "Tangail", thana_code: "274", thana_name: "Madhupur" },
  { dist_code: "50", dist_name: "Sunamganj", thana_code: "569", thana_name: "Madhyanagar" },
  { dist_code: "45", dist_name: "Faridpur", thana_code: "382", thana_name: "Madukhali" },
  { dist_code: "21", dist_name: "Magura", thana_code: "148", thana_name: "Magura Sadar" },
  { dist_code: "11", dist_name: "Naogaon", thana_code: "80", thana_name: "Mahadebpur" },
  { dist_code: "62", dist_name: "Khagrachhari", thana_code: "532", thana_name: "Mahalchhari" },
  { dist_code: "61", dist_name: "Cox`s Bazar", thana_code: "524", thana_name: "Maheshkhali" },
  { dist_code: "20", dist_name: "Jhenaidah", thana_code: "146", thana_name: "Mahespur" },
  { dist_code: "11", dist_name: "Naogaon", thana_code: "81", thana_name: "Manda" },
  { dist_code: "62", dist_name: "Khagrachhari", thana_code: "533", thana_name: "Manikchhari" },
  { dist_code: "39", dist_name: "Manikganj", thana_code: "295", thana_name: "Manikganj Sadar" },
  { dist_code: "23", dist_name: "Jashore", thana_code: "161", thana_name: "Manirampur" },
  { dist_code: "42", dist_name: "Narsingdi", thana_code: "361", thana_name: "Manohardi" },
  { dist_code: "30", dist_name: "Bhola", thana_code: "219", thana_name: "Manpura" },
  { dist_code: "27", dist_name: "Pirojpur", thana_code: "195", thana_name: "Mathbaria" },
  { dist_code: "14", dist_name: "Rajshahi", thana_code: "105", thana_name: "Matihar" },
  { dist_code: "62", dist_name: "Khagrachhari", thana_code: "534", thana_name: "Matiranga" },
  { dist_code: "56", dist_name: "Chandpur", thana_code: "473", thana_name: "Matlab" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "464", thana_name: "Meghna" },
  { dist_code: "29", dist_name: "Barishal", thana_code: "211", thana_name: "Mehendiganj" },
  { dist_code: "18", dist_name: "Meherpur", thana_code: "136", thana_name: "Meherpur Sadar" },
  { dist_code: "36", dist_name: "Jamalpur", thana_code: "265", thana_name: "Melandaha" },
  { dist_code: "17", dist_name: "Kushtia", thana_code: "134", thana_name: "Mirpur" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "327", thana_name: "Mirpur Model" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "512", thana_name: "Mirsharai" },
  { dist_code: "31", dist_name: "Patuakhali", thana_code: "226", thana_name: "Mirzaganj" },
  { dist_code: "37", dist_name: "Tangail", thana_code: "275", thana_name: "Mirzapur" },
  { dist_code: "6", dist_name: "Rangpur", thana_code: "38", thana_name: "Mitha Pukur" },
  { dist_code: "38", dist_name: "Kishoreganj", thana_code: "288", thana_name: "Mithamoin" },
  { dist_code: "21", dist_name: "Magura", thana_code: "149", thana_name: "Mohammadpur" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "328", thana_name: "Mohammadpur" },
  { dist_code: "33", dist_name: "Netrokona", thana_code: "240", thana_name: "Mohanganj" },
  { dist_code: "14", dist_name: "Rajshahi", thana_code: "106", thana_name: "Mohanpur" },
  { dist_code: "26", dist_name: "Bagerhat", thana_code: "188", thana_name: "Mollahat" },
  { dist_code: "26", dist_name: "Bagerhat", thana_code: "189", thana_name: "Mongla" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "465", thana_name: "Monohorganj" },
  { dist_code: "26", dist_name: "Bagerhat", thana_code: "190", thana_name: "Morrelganj" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "329", thana_name: "Motijheel" },
  { dist_code: "52", dist_name: "Moulvibazar", thana_code: "433", thana_name: "Moulvibazar Sadar" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "330", thana_name: "Mugda" },
  { dist_code: "18", dist_name: "Meherpur", thana_code: "137", thana_name: "Mujib Nagar" },
  { dist_code: "47", dist_name: "Gopalganj", thana_code: "394", thana_name: "Muksudpur" },
  { dist_code: "34", dist_name: "Mymensingh", thana_code: "250", thana_name: "Muktagachha" },
  { dist_code: "29", dist_name: "Barishal", thana_code: "212", thana_name: "Muladi" },
  { dist_code: "44", dist_name: "Munshiganj", thana_code: "373", thana_name: "Munshiganj Sadar" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "466", thana_name: "Muradnagar" },
  { dist_code: "34", dist_name: "Mymensingh", thana_code: "251", thana_name: "Mymensingh Sadar" },
  { dist_code: "53", dist_name: "Habiganj", thana_code: "443", thana_name: "Nabiganj" },
  { dist_code: "54", dist_name: "Brahmanbaria", thana_code: "449", thana_name: "Nabinagar" },
  { dist_code: "13", dist_name: "Chapai Nawabganj", thana_code: "96", thana_name: "Nachole" },
  { dist_code: "45", dist_name: "Faridpur", thana_code: "383", thana_name: "Nagarkanda" },
  { dist_code: "37", dist_name: "Tangail", thana_code: "276", thana_name: "Nagarpur" },
  { dist_code: "7", dist_name: "Kurigram", thana_code: "47", thana_name: "Nageshwari" },
  { dist_code: "64", dist_name: "Bandarban", thana_code: "550", thana_name: "Naikhongchhari" },
  { dist_code: "35", dist_name: "Sherpur", thana_code: "256", thana_name: "Nakla" },
  { dist_code: "28", dist_name: "Jhalakathi", thana_code: "202", thana_name: "Nalchity" },
  { dist_code: "12", dist_name: "Natore", thana_code: "556", thana_name: "Naldanga" },
  { dist_code: "35", dist_name: "Sherpur", thana_code: "257", thana_name: "Nalitabari" },
  { dist_code: "34", dist_name: "Mymensingh", thana_code: "252", thana_name: "Nandail" },
  { dist_code: "10", dist_name: "Bogura", thana_code: "71", thana_name: "Nandigram" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "463", thana_name: "Nangalkot" },
  { dist_code: "63", dist_name: "Rangamati", thana_code: "544", thana_name: "Naniarchar" },
  { dist_code: "11", dist_name: "Naogaon", thana_code: "82", thana_name: "Naogaon Sadar" },
  { dist_code: "22", dist_name: "Narail", thana_code: "154", thana_name: "NarailSadar" },
  { dist_code: "43", dist_name: "Narayanganj", thana_code: "368", thana_name: "Narayanganj Sadar" },
  { dist_code: "49", dist_name: "Shariatpur", thana_code: "403", thana_name: "Naria" },
  { dist_code: "42", dist_name: "Narsingdi", thana_code: "362", thana_name: "Narsingdi Sadar" },
  { dist_code: "54", dist_name: "Brahmanbaria", thana_code: "450", thana_name: "Nasirnagar" },
  { dist_code: "12", dist_name: "Natore", thana_code: "92", thana_name: "Natore Sadar" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "332", thana_name: "Nawabganj" },
  { dist_code: "3", dist_name: "Dinajpur", thana_code: "22", thana_name: "Nawabganj" },
  { dist_code: "13", dist_name: "Chapai Nawabganj", thana_code: "97", thana_name: "Nawabganj Sadar" },
  { dist_code: "27", dist_name: "Pirojpur", thana_code: "196", thana_name: "Nazirpur" },
  { dist_code: "27", dist_name: "Pirojpur", thana_code: "197", thana_name: "Nesarabad (Swarupkati)" },
  { dist_code: "33", dist_name: "Netrokona", thana_code: "241", thana_name: "Netrokona Sadar" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "331", thana_name: "New Market" },
  { dist_code: "11", dist_name: "Naogaon", thana_code: "83", thana_name: "Niamatpur" },
  { dist_code: "38", dist_name: "Kishoreganj", thana_code: "289", thana_name: "Nikli" },
  { dist_code: "4", dist_name: "Nilphamari", thana_code: "28", thana_name: "Nilphamari Sadar" },
  { dist_code: "58", dist_name: "Noakhali", thana_code: "486", thana_name: "Noakhali Sadar (Sudharam)" },
  { dist_code: "51", dist_name: "Sylhet", thana_code: "568", thana_name: "Osmaninagar" },
  { dist_code: "14", dist_name: "Rajshahi", thana_code: "107", thana_name: "Paba" },
  { dist_code: "16", dist_name: "Pabna", thana_code: "126", thana_name: "Pabna Sadar" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "513", thana_name: "Pahartali" },
  { dist_code: "25", dist_name: "Khulna", thana_code: "179", thana_name: "Paikgachha" },
  { dist_code: "38", dist_name: "Kishoreganj", thana_code: "290", thana_name: "Pakundia" },
  { dist_code: "42", dist_name: "Narsingdi", thana_code: "363", thana_name: "Palash" },
  { dist_code: "8", dist_name: "Gaibandha", thana_code: "56", thana_name: "Palashbari" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "333", thana_name: "Pallabi" },
  { dist_code: "49", dist_name: "Shariatpur", thana_code: "404", thana_name: "Palong(Sadar)" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "334", thana_name: "Paltan Model" },
  { dist_code: "1", dist_name: "Panchagarh", thana_code: "4", thana_name: "Panchagarh Sadar" },
  { dist_code: "9", dist_name: "Joypurhat", thana_code: "64", thana_name: "Panchbibi" },
  { dist_code: "62", dist_name: "Khagrachhari", thana_code: "535", thana_name: "Panchhari" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "514", thana_name: "Panchlaish" },
  { dist_code: "46", dist_name: "Rajbari", thana_code: "389", thana_name: "Pangsha" },
  { dist_code: "3", dist_name: "Dinajpur", thana_code: "23", thana_name: "Parbatipur" },
  { dist_code: "59", dist_name: "Feni", thana_code: "494", thana_name: "Parshuram" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "560", thana_name: "Patenga" },
  { dist_code: "5", dist_name: "Lalmonirhat", thana_code: "34", thana_name: "Patgram" },
  { dist_code: "32", dist_name: "Barguna", thana_code: "232", thana_name: "Patharghata" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "515", thana_name: "Patiya" },
  { dist_code: "11", dist_name: "Naogaon", thana_code: "84", thana_name: "Patnitala" },
  { dist_code: "31", dist_name: "Patuakhali", thana_code: "227", thana_name: "Patuakhali Sadar" },
  { dist_code: "61", dist_name: "Cox`s Bazar", thana_code: "525", thana_name: "Pekua" },
  { dist_code: "7", dist_name: "Kurigram", thana_code: "48", thana_name: "Phulbari" },
  { dist_code: "34", dist_name: "Mymensingh", thana_code: "253", thana_name: "Phulpur" },
  { dist_code: "25", dist_name: "Khulna", thana_code: "180", thana_name: "Phultala" },
  { dist_code: "6", dist_name: "Rangpur", thana_code: "39", thana_name: "Pirgachha" },
  { dist_code: "6", dist_name: "Rangpur", thana_code: "40", thana_name: "Pirganj" },
  { dist_code: "2", dist_name: "Thakurgaon", thana_code: "8", thana_name: "Pirganj" },
  { dist_code: "27", dist_name: "Pirojpur", thana_code: "198", thana_name: "Pirojpur Sadar" },
  { dist_code: "11", dist_name: "Naogaon", thana_code: "85", thana_name: "Porsha" },
  { dist_code: "33", dist_name: "Netrokona", thana_code: "242", thana_name: "Purbadhala" },
  { dist_code: "14", dist_name: "Rajshahi", thana_code: "108", thana_name: "Puthia" },
  { dist_code: "57", dist_name: "Lakshmipur", thana_code: "478", thana_name: "Raipur" },
  { dist_code: "28", dist_name: "Jhalakathi", thana_code: "203", thana_name: "Rajapur" },
  { dist_code: "7", dist_name: "Kurigram", thana_code: "49", thana_name: "Rajarhat" },
  { dist_code: "63", dist_name: "Rangamati", thana_code: "545", thana_name: "Rajasthali" },
  { dist_code: "46", dist_name: "Rajbari", thana_code: "390", thana_name: "Rajbari Sadar" },
  { dist_code: "7", dist_name: "Kurigram", thana_code: "50", thana_name: "Rajibpur" },
  { dist_code: "52", dist_name: "Moulvibazar", thana_code: "434", thana_name: "Rajnagar" },
  { dist_code: "48", dist_name: "Madaripur", thana_code: "398", thana_name: "Rajoir" },
  { dist_code: "14", dist_name: "Rajshahi", thana_code: "109", thana_name: "Rajpara" },
  { dist_code: "57", dist_name: "Lakshmipur", thana_code: "479", thana_name: "Ramganj" },
  { dist_code: "62", dist_name: "Khagrachhari", thana_code: "536", thana_name: "Ramgarh" },
  { dist_code: "57", dist_name: "Lakshmipur", thana_code: "480", thana_name: "Ramgati" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "335", thana_name: "Ramna Model" },
  { dist_code: "26", dist_name: "Bagerhat", thana_code: "191", thana_name: "Rampal" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "336", thana_name: "Rampura" },
  { dist_code: "61", dist_name: "Cox`s Bazar", thana_code: "526", thana_name: "Ramu" },
  { dist_code: "31", dist_name: "Patuakhali", thana_code: "557", thana_name: "Rangabali" },
  { dist_code: "63", dist_name: "Rangamati", thana_code: "546", thana_name: "Rangamati Sadar" },
  { dist_code: "6", dist_name: "Rangpur", thana_code: "41", thana_name: "Rangpur Sadar" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "516", thana_name: "Rangunia" },
  { dist_code: "11", dist_name: "Naogaon", thana_code: "86", thana_name: "Raninagar" },
  { dist_code: "2", dist_name: "Thakurgaon", thana_code: "9", thana_name: "Ranisankail" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "517", thana_name: "Raozan" },
  { dist_code: "64", dist_name: "Bandarban", thana_code: "551", thana_name: "Rowangchhari" },
  { dist_code: "7", dist_name: "Kurigram", thana_code: "51", thana_name: "Rowmari" },
  { dist_code: "15", dist_name: "Sirajganj", thana_code: "115", thana_name: "Royganj" },
  { dist_code: "42", dist_name: "Narsingdi", thana_code: "364", thana_name: "Roypura" },
  { dist_code: "64", dist_name: "Bandarban", thana_code: "552", thana_name: "Ruma" },
  { dist_code: "43", dist_name: "Narayanganj", thana_code: "369", thana_name: "Rupganj" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "337", thana_name: "Rupnagar" },
  { dist_code: "25", dist_name: "Khulna", thana_code: "181", thana_name: "Rupsa" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "338", thana_name: "Sabujbhag" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "563", thana_name: "Sadarghat" },
  { dist_code: "45", dist_name: "Faridpur", thana_code: "384", thana_name: "Sadarpur" },
  { dist_code: "8", dist_name: "Gaibandha", thana_code: "57", thana_name: "Sadullapur" },
  { dist_code: "8", dist_name: "Gaibandha", thana_code: "58", thana_name: "Saghatta" },
  { dist_code: "4", dist_name: "Nilphamari", thana_code: "29", thana_name: "Saidpur" },
  { dist_code: "37", dist_name: "Tangail", thana_code: "277", thana_name: "Sakhipur" },
  { dist_code: "45", dist_name: "Faridpur", thana_code: "385", thana_name: "Saltha" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "518", thana_name: "Sandwip" },
  { dist_code: "16", dist_name: "Pabna", thana_code: "127", thana_name: "Santhia" },
  { dist_code: "11", dist_name: "Naogaon", thana_code: "87", thana_name: "Sapahar" },
  { dist_code: "54", dist_name: "Brahmanbaria", thana_code: "451", thana_name: "Sarail" },
  { dist_code: "26", dist_name: "Bagerhat", thana_code: "192", thana_name: "Sarankhola" },
  { dist_code: "10", dist_name: "Bogura", thana_code: "72", thana_name: "Sariakandi" },
  { dist_code: "36", dist_name: "Jamalpur", thana_code: "266", thana_name: "Sarishabari" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "519", thana_name: "Satkania" },
  { dist_code: "24", dist_name: "Satkhira", thana_code: "167", thana_name: "Satkhira Sadar" },
  { dist_code: "39", dist_name: "Manikganj", thana_code: "296", thana_name: "Saturia" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "341", thana_name: "Savar" },
  { dist_code: "58", dist_name: "Noakhali", thana_code: "487", thana_name: "Senbagh" },
  { dist_code: "44", dist_name: "Munshiganj", thana_code: "374", thana_name: "Serajdikhan" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "339", thana_name: "Shah Ali" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "340", thana_name: "Shahbag" },
  { dist_code: "15", dist_name: "Sirajganj", thana_code: "116", thana_name: "Shahjadpur" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "342", thana_name: "Shahjahanpur" },
  { dist_code: "56", dist_name: "Chandpur", thana_code: "474", thana_name: "Shahrasti" },
  { dist_code: "20", dist_name: "Jhenaidah", thana_code: "147", thana_name: "Shailkupa" },
  { dist_code: "10", dist_name: "Bogura", thana_code: "73", thana_name: "Shajhanpur" },
  { dist_code: "21", dist_name: "Magura", thana_code: "150", thana_name: "Shalikha" },
  { dist_code: "50", dist_name: "Sunamganj", thana_code: "414", thana_name: "Shalla" },
  { dist_code: "50", dist_name: "Sunamganj", thana_code: "408", thana_name: "Shantiganj/ Dakshin Sunamganj" },
  { dist_code: "23", dist_name: "Jashore", thana_code: "162", thana_name: "Sharsha" },
  { dist_code: "53", dist_name: "Habiganj", thana_code: "555", thana_name: "Shayestaganj" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "343", thana_name: "Sher e Bangla Nagar" },
  { dist_code: "10", dist_name: "Bogura", thana_code: "74", thana_name: "Sherpur" },
  { dist_code: "35", dist_name: "Sherpur", thana_code: "258", thana_name: "Sherpur Sadar" },
  { dist_code: "39", dist_name: "Manikganj", thana_code: "297", thana_name: "Shibalaya" },
  { dist_code: "48", dist_name: "Madaripur", thana_code: "399", thana_name: "Shibchar" },
  { dist_code: "13", dist_name: "Chapai Nawabganj", thana_code: "98", thana_name: "Shibganj" },
  { dist_code: "10", dist_name: "Bogura", thana_code: "75", thana_name: "Shibganj" },
  { dist_code: "42", dist_name: "Narsingdi", thana_code: "365", thana_name: "Shibpur" },
  { dist_code: "24", dist_name: "Satkhira", thana_code: "168", thana_name: "Shyamnagar" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "344", thana_name: "Shyampur" },
  { dist_code: "43", dist_name: "Narayanganj", thana_code: "559", thana_name: "Siddirganj" },
  { dist_code: "39", dist_name: "Manikganj", thana_code: "298", thana_name: "Singair" },
  { dist_code: "12", dist_name: "Natore", thana_code: "93", thana_name: "Singra" },
  { dist_code: "15", dist_name: "Sirajganj", thana_code: "117", thana_name: "Sirajganj Sadar" },
  { dist_code: "60", dist_name: "Chattogram", thana_code: "520", thana_name: "Sitakunda" },
  { dist_code: "25", dist_name: "Khulna", thana_code: "182", thana_name: "Sonadanga" },
  { dist_code: "59", dist_name: "Feni", thana_code: "495", thana_name: "Sonagazi" },
  { dist_code: "58", dist_name: "Noakhali", thana_code: "488", thana_name: "Sonaimuri" },
  { dist_code: "43", dist_name: "Narayanganj", thana_code: "370", thana_name: "Sonargaon" },
  { dist_code: "10", dist_name: "Bogura", thana_code: "76", thana_name: "Sonatola" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "558", thana_name: "South Keraniganj" },
  { dist_code: "35", dist_name: "Sherpur", thana_code: "259", thana_name: "Sreebardi" },
  { dist_code: "52", dist_name: "Moulvibazar", thana_code: "435", thana_name: "Sreemangal" },
  { dist_code: "44", dist_name: "Munshiganj", thana_code: "375", thana_name: "Sreenagar" },
  { dist_code: "21", dist_name: "Magura", thana_code: "151", thana_name: "Sreepur" },
  { dist_code: "41", dist_name: "Gazipur", thana_code: "358", thana_name: "Sreepur" },
  { dist_code: "58", dist_name: "Noakhali", thana_code: "489", thana_name: "Subornachhar" },
  { dist_code: "16", dist_name: "Pabna", thana_code: "128", thana_name: "Sujanagar" },
  { dist_code: "50", dist_name: "Sunamganj", thana_code: "415", thana_name: "Sunamganj Sadar" },
  { dist_code: "8", dist_name: "Gaibandha", thana_code: "59", thana_name: "Sundarganj" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "345", thana_name: "Sutrapur" },
  { dist_code: "51", dist_name: "Sylhet", thana_code: "426", thana_name: "Sylhet Sadar" },
  { dist_code: "50", dist_name: "Sunamganj", thana_code: "416", thana_name: "Tahirpur" },
  { dist_code: "24", dist_name: "Satkhira", thana_code: "169", thana_name: "Tala" },
  { dist_code: "32", dist_name: "Barguna", thana_code: "567", thana_name: "TalToli" },
  { dist_code: "37", dist_name: "Tangail", thana_code: "278", thana_name: "Tangail Sadar" },
  { dist_code: "14", dist_name: "Rajshahi", thana_code: "110", thana_name: "Tanore" },
  { dist_code: "6", dist_name: "Rangpur", thana_code: "42", thana_name: "Taraganj" },
  { dist_code: "38", dist_name: "Kishoreganj", thana_code: "291", thana_name: "Tarail" },
  { dist_code: "34", dist_name: "Mymensingh", thana_code: "554", thana_name: "Tarakanda" },
  { dist_code: "15", dist_name: "Sirajganj", thana_code: "118", thana_name: "Tarash" },
  { dist_code: "30", dist_name: "Bhola", thana_code: "220", thana_name: "Tazumuddin" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "346", thana_name: "Tejgaon" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "347", thana_name: "Tejgaon Industrial" },
  { dist_code: "61", dist_name: "Cox`s Bazar", thana_code: "527", thana_name: "Teknaf" },
  { dist_code: "1", dist_name: "Panchagarh", thana_code: "5", thana_name: "Tentulia" },
  { dist_code: "25", dist_name: "Khulna", thana_code: "183", thana_name: "Terokhada" },
  { dist_code: "2", dist_name: "Thakurgaon", thana_code: "10", thana_name: "Thakurgaon Sadar" },
  { dist_code: "64", dist_name: "Bandarban", thana_code: "553", thana_name: "Thanchi" },
  { dist_code: "55", dist_name: "Cumilla", thana_code: "467", thana_name: "Titas" },
  { dist_code: "41", dist_name: "Gazipur", thana_code: "359", thana_name: "Tongi" },
  { dist_code: "44", dist_name: "Munshiganj", thana_code: "376", thana_name: "Tongibari" },
  { dist_code: "34", dist_name: "Mymensingh", thana_code: "254", thana_name: "Trishal" },
  { dist_code: "47", dist_name: "Gopalganj", thana_code: "395", thana_name: "Tungi Para" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "348", thana_name: "Turag" },
  { dist_code: "61", dist_name: "Cox`s Bazar", thana_code: "528", thana_name: "Ukhia" },
  { dist_code: "7", dist_name: "Kurigram", thana_code: "52", thana_name: "Ulipur" },
  { dist_code: "15", dist_name: "Sirajganj", thana_code: "119", thana_name: "Ullah Para" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "349", thana_name: "Uttar Khan" },
  { dist_code: "56", dist_name: "Chandpur", thana_code: "475", thana_name: "Uttar Matlab" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "350", thana_name: "Uttara East" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "351", thana_name: "Uttara West" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "352", thana_name: "Vatara" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "353", thana_name: "Wari" },
  { dist_code: "29", dist_name: "Barishal", thana_code: "213", thana_name: "Wazirpur" },
  { dist_code: "51", dist_name: "Sylhet", thana_code: "428", thana_name: "Zakiganj" },
  { dist_code: "49", dist_name: "Shariatpur", thana_code: "405", thana_name: "Zanjira" },
];



// ============================================================
// Fields to save/load
// ============================================================

const FIELDS_TO_SAVE = [
  "name", "name_bn", "father", "father_bn", "mother", "mother_bn", "dob",
  "religion", "gender",
  "nid", "nid_no", "breg", "breg_no", "passport", "passport_no",
  "marital_status", "spouse_name",
  "mobile", "email", "quota", "quota_details", "dep_status",
  "present_careof", "present_village", "present_district", "present_upazila",
  "present_post", "present_postcode",
  "same_as_present",
  "permanent_careof", "permanent_village", "permanent_district",
  "permanent_upazila", "permanent_post", "permanent_postcode",
  "ssc_exam", "ssc_roll", "ssc_board", "ssc_group", "ssc_result_type", "ssc_result", "ssc_year",
  "hsc_exam", "hsc_roll", "hsc_board", "hsc_group", "hsc_result_type", "hsc_result", "hsc_year",
  "gra_exam", "gra_institute", "gra_year", "gra_subject", "gra_result_type", "gra_result", "gra_duration",
  "mas_exam", "mas_institute", "mas_year", "mas_subject", "mas_result_type", "mas_result", "mas_duration",
];

// ============================================================
// Helpers
// ============================================================

function $(id) { return document.getElementById(id); }
function show(id) { $(id).classList.remove("hidden"); }
function hide(id) { $(id).classList.add("hidden"); }

function setStatus(msg, type = "info") {
  const el = $("status");
  el.textContent = msg;
  el.className = "status " + type;
  if (type === "success" || type === "error") {
    setTimeout(() => { el.textContent = ""; el.className = "status"; }, 4000);
  }
}

// ============================================================
// District/Upazila population
// ============================================================

function populateDropdown(sel, items, valueKey, textKey, placeholder) {
  while (sel.firstChild) sel.removeChild(sel.firstChild);
  const ph = document.createElement("option");
  ph.value = "";
  ph.textContent = placeholder;
  sel.appendChild(ph);
  items.forEach(item => {
    const opt = document.createElement("option");
    opt.value = item[valueKey];
    opt.textContent = item[textKey];
    sel.appendChild(opt);
  });
}

function populateUpazilas(districtCode, selectId) {
  const filtered = districtCode ? ALL_UPAZILAS.filter(u => u.dist_code === districtCode) : [];
  populateDropdown($(selectId), filtered, "thana_code", "thana_name", "-- Select Upazila --");
}

// ============================================================
// Load settings
// ============================================================

async function loadSettings() {
  const data = await chrome.storage.sync.get("teletalkData");
  const saved = data.teletalkData || {};

  FIELDS_TO_SAVE.forEach(id => {
    const el = $(id);
    if (!el) return;
    if (el.type === "checkbox") {
      el.checked = saved[id] !== undefined ? saved[id] : (id === "same_as_present");
    } else {
      el.value = saved[id] || "";
    }
  });

  // Populate district dropdowns
  populateDropdown($("present_district"), DISTRICTS, "code", "name", "-- Select District --");
  populateDropdown($("permanent_district"), DISTRICTS, "code", "name", "-- Select District --");

  // Restore selected districts and populate their upazilas
  if (saved.present_district) {
    $("present_district").value = saved.present_district;
    populateUpazilas(saved.present_district, "present_upazila");
    if (saved.present_upazila) $("present_upazila").value = saved.present_upazila;
  }
  if (saved.permanent_district) {
    $("permanent_district").value = saved.permanent_district;
    populateUpazilas(saved.permanent_district, "permanent_upazila");
    if (saved.permanent_upazila) $("permanent_upazila").value = saved.permanent_upazila;
  }

  // Trigger UI toggles
  toggleSpouseField();
  togglePermFields();
  toggleResultField("ssc_result_type", "sscResultLabel");
  toggleResultField("hsc_result_type", "hscResultLabel");
  toggleResultField("gra_result_type", "graResultLabel");
  toggleResultField("mas_result_type", "masResultLabel");
  toggleIdField("nid", "nidNoLabel");
  toggleIdField("breg", "bregNoLabel");
  toggleIdField("passport", "passportNoLabel");
  toggleQuotaDetails();
}

// ============================================================
// Save settings
// ============================================================

function saveSettings() {
  const data = {};
  FIELDS_TO_SAVE.forEach(id => {
    const el = $(id);
    if (!el) return;
    data[id] = el.type === "checkbox" ? el.checked : el.value;
  });
  chrome.storage.sync.set({ teletalkData: data });
  setStatus("✅ Settings saved!", "success");
}

// ============================================================
// UI Toggles
// ============================================================

function toggleSpouseField() {
  $("marital_status").value === "Married" ? show("spouseLabel") : hide("spouseLabel");
}

function togglePermFields() {
  $("same_as_present").checked ? hide("permFields") : show("permFields");
}

function toggleResultField(selectId, labelId) {
  const v = $(selectId).value;
  (v === "4" || v === "5") ? show(labelId) : hide(labelId);
}

function toggleQuotaDetails() {
  $("quota").value !== "8" ? show("quotaDetailsLabel") : hide("quotaDetailsLabel");
}

function toggleIdField(selectId, labelId) {
  $(selectId).value === "1" ? show(labelId) : hide(labelId);
}

// ============================================================
// Event listeners
// ============================================================

document.addEventListener("DOMContentLoaded", async () => {
  await loadSettings();

  // UI toggles
  $("marital_status").addEventListener("change", toggleSpouseField);
  $("same_as_present").addEventListener("change", togglePermFields);
  $("quota").addEventListener("change", toggleQuotaDetails);
  $("ssc_result_type").addEventListener("change", () => toggleResultField("ssc_result_type", "sscResultLabel"));
  $("hsc_result_type").addEventListener("change", () => toggleResultField("hsc_result_type", "hscResultLabel"));
  $("gra_result_type").addEventListener("change", () => toggleResultField("gra_result_type", "graResultLabel"));
  $("mas_result_type").addEventListener("change", () => toggleResultField("mas_result_type", "masResultLabel"));
  $("nid").addEventListener("change", () => toggleIdField("nid", "nidNoLabel"));
  $("breg").addEventListener("change", () => toggleIdField("breg", "bregNoLabel"));
  $("passport").addEventListener("change", () => toggleIdField("passport", "passportNoLabel"));

  // District → Upazila cascading
  $("present_district").addEventListener("change", function () {
    populateUpazilas(this.value, "present_upazila");
  });
  $("permanent_district").addEventListener("change", function () {
    populateUpazilas(this.value, "permanent_upazila");
  });

  // Save button
  $("saveBtn").addEventListener("click", saveSettings);
});
