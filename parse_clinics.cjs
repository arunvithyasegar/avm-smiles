const fs = require('fs');
const path = require('path');

const rawText = fs.readFileSync(path.join(__dirname, 'clinics_raw.txt'), 'utf8');

const clinicBlocks = rawText.split('Clinic Logo').filter(t => t.trim().length > 0);

const parsedClinics = [];

// Helper function to extract city and state from address strings. Simple heuristic.
function getCityState(addressStr) {
    if (!addressStr) return { city: "Various", state: "India" };
    const lower = addressStr.toLowerCase();

    // States mappings
    let state = "India";
    if (lower.includes('tamil nadu')) state = "Tamil Nadu";
    else if (lower.includes('karnataka')) state = "Karnataka";
    else if (lower.includes('maharashtra')) state = "Maharashtra";
    else if (lower.includes('telangana')) state = "Telangana";
    else if (lower.includes('gujarat')) state = "Gujarat";
    else if (lower.includes('delhi')) state = "Delhi";
    else if (lower.includes('kerala')) state = "Kerala";
    else if (lower.includes('uttarakhand')) state = "Uttarakhand";
    else if (lower.includes('haryana')) state = "Haryana";
    else if (lower.includes('madhya pradesh')) state = "Madhya Pradesh";
    else if (lower.includes('uttar pradesh')) state = "Uttar Pradesh";
    else if (lower.includes('goa')) state = "Goa";
    else if (lower.includes('rajasthan') || lower.includes('jaipur')) state = "Rajasthan";

    // Cities mappings
    let city = "Unknown";
    if (lower.includes('coimbatore')) city = "Coimbatore";
    else if (lower.includes('bengaluru') || lower.includes('bangalore') || lower.includes('banglore')) city = "Bengaluru";
    else if (lower.includes('mumbai') || lower.includes('navi mumbai') || lower.includes('thane') || lower.includes('kalyan') || lower.includes('bhiwandi') || lower.includes('dombivli') || lower.includes('dombivali') || lower.includes('ambernath') || lower.includes('badlapur') || lower.includes('virar') || lower.includes('vasai') || lower.includes('mira road') || lower.includes('palghar') || lower.includes('panvel')) city = "Mumbai";
    else if (lower.includes('pune') || lower.includes('pimpri')) city = "Pune";
    else if (lower.includes('hyderabad') || lower.includes('secunderabad')) city = "Hyderabad";
    else if (lower.includes('ahmedabad') || lower.includes('gandhinagar')) city = "Ahmedabad";
    else if (lower.includes('surat')) city = "Surat";
    else if (lower.includes('vadodra') || lower.includes('vadodara')) city = "Vadodara";
    else if (lower.includes('rajkot')) city = "Rajkot";
    else if (lower.includes('new delhi') || lower.includes('delhi')) city = "New Delhi";
    else if (lower.includes('gurgaon')) city = "Gurugram";
    else if (lower.includes('noida')) city = "Noida";
    else if (lower.includes('chennai')) city = "Chennai";
    else if (lower.includes('tiruchirappalli')) city = "Tiruchirappalli";
    else if (lower.includes('kochi') || lower.includes('ernakulam')) city = "Kochi";
    else if (lower.includes('thiruvananthapuram')) city = "Thiruvananthapuram";
    else if (lower.includes('dehradun')) city = "Dehradun";
    else if (lower.includes('indore')) city = "Indore";
    else if (lower.includes('bhopal')) city = "Bhopal";
    else if (lower.includes('nagpur')) city = "Nagpur";
    else if (lower.includes('aurangabad')) city = "Aurangabad";
    else if (lower.includes('nashik')) city = "Nashik";
    else if (lower.includes('chakan')) city = "Pune District";
    else if (lower.includes('satara')) city = "Satara";
    else if (lower.includes('hubballi')) city = "Hubballi";
    else if (lower.includes('mysuru')) city = "Mysuru";
    else if (lower.includes('mangalore') || lower.includes('mangaluru')) city = "Mangaluru";
    else if (lower.includes('panchkula')) city = "Panchkula";
    else if (lower.includes('margoa') || lower.includes('goa') || lower.includes('porvorim')) city = "Goa";
    else if (lower.includes('jaipur')) city = "Jaipur";

    return { city, state };
}

for (const block of clinicBlocks) {
    const lines = block.split('\n').map(l => l.trim()).filter(l => l.length > 0);

    // Ignore footer block if it accidentally got caught
    if (lines.join(' ').toLowerCase().includes('take the first step towards a perfect smile')) continue;

    let idx = 0;
    let name = "AVMSmiles Dental Clinic";

    if (lines[idx].includes('AVMSmiles Dental Clinic')) {
        idx++;
    }

    let phone = "";
    if (lines.length > 0) {
        let lastLine = lines[lines.length - 1];
        if (lastLine.includes('+91') || /\d/.test(lastLine)) {
            phone = lastLine;
            lines.pop(); // Remove phone from lines
        }
    }

    // the rest is address
    let address = lines.slice(idx).join(', ');

    let { city, state } = getCityState(address);

    if (address.length > 5) {
        parsedClinics.push({
            name,
            address,
            phone: phone || "+91 78929 30467",
            city,
            state
        });
    }
}

fs.writeFileSync(path.join(__dirname, 'src/data', 'clinics.json'), JSON.stringify(parsedClinics, null, 2));
console.log(`Parsed ${parsedClinics.length} clinics successfully!`);
