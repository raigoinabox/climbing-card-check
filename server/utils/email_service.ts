export function sendForgotPasswordEmail(email: string, token: string) {
  const tokenUrl = createUrl(`/reset-password`, { token });

  return sendEmail(
    email,
    "Uue parooli määramine",
    `Tere!

Teie kontole paluti paroolivahetust.

Selle jaoks minge [siia](${tokenUrl}) ja sättige endale uus parool. See link
kehtib tund aega.

Kui see ei olnud teie, siis te ei pea midagi tegema.

Tänades,  
Ronimisliidu meeskond`,
  );
}

export function sendRegistrationEmail(
  email: string,
  uuid: string,
  cardType: "roheline" | "punane",
) {
  let estTypeDescription;
  let engTypeDescription;
  if (cardType == "roheline") {
    estTypeDescription = "rohelise";
    engTypeDescription = "green";
  } else if (cardType == "punane") {
    estTypeDescription = "punase";
    engTypeDescription = "red";
  } else {
    const exhaustivenessCheck: never = cardType;
    console.log("Never hit", exhaustivenessCheck);
  }

  const registrationUrl = createUrl(`/exams/climber-${uuid}`);

  return sendEmail(
    email,
    "Teid lisati Ronimisliidu julgestajakaartide registrisse",
    `Tere!

Teie instruktor on kinnitanud, et olete edukalt läbinud ${estTypeDescription} kaardi
eksami. Selleks, et saaksime teid registrisse kanda, on tarvis vajutada järgmist
[linki](${registrationUrl}) ja

1. lugeda läbi andmekaitse tingimused ning anda nõusolek andmete töötluseks
2. lugeda läbi omavastutusdeklaratsioon ning kinnitada sellega nõustumist
3. maksta Ronimisliidule registreerimistasu ${REGISTRATION_FEE}€.

Kui see kõik on tehtud, siis on teie registreerimine lõpuni viidud ja teil on
kehtiv kaart.

Tänades,  
Ronimisliidu meeskond

----------------------

Hello!

Your examiner has confirmed that you have successfully completed the
${engTypeDescription} card exam. To be entered in the register, please click
the following [link](${registrationUrl}) and

1. read through the privacy policy and give your consent for the processing of
    your data
2. read through the liability waiver and confirm your acceptance
3. pay the registration fee of ${REGISTRATION_FEE}€ to Ronimisliit.

When all that is done, then your registration has been completed and you have an
active belay card.

Yours,  
Estonian Climbing Association`,
  );
}

export function sendRejectionEmail(email: string) {
  return sendEmail(
    email,
    "Teid eemaldati julgestajakaartide registrist",
    `Tere!

Seoses ronimisliidu tasu makse tagasi võtmisega on teid meie julgestajakaarti
registrist eemaldatud.

Parimat,  
Ronimisliidu meeskond`,
  );
}

export function sendErrorEmail(context: string, error: Error) {
  if (process.env.MAINTAINER_EMAIL) {
    sendEmail(
      process.env.MAINTAINER_EMAIL,
      "Ronimisliidu registris: vigased andmed andmebaasis",
      `${context}

\`\`\`
${String(error)}
\`\`\``,
    );
  }
}
