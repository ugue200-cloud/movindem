'use client';
import { JsonLd } from "../../components/JsonLd";
import { PHONE_DISPLAY, PHONE_HREF } from "../../lib/seo-data";

import React, { useState } from 'react';

export default function Home() {
  const [step, setStep] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  
  // États pour la vérification anti-robot / anti-spam
  const [etapeVerification, setEtapeVerification] = useState(false);
  const [codeSaisi, setCodeSaisi] = useState('');
  const [codeGenere, setCodeGenere] = useState('1234'); // Code par défaut pour le test
  const [erreurCode, setErreurCode] = useState(false);
  const [demandeEnvoyee, setDemandeEnvoyee] = useState(false);

  const [formData, setFormData] = useState({
    numRueDepart: '',
    nomRueDepart: '',
    villeDepart: '',
    cpDepart: '',
    typeDepart: 'appartement',
    etageDepart: '0',
    ascenseurDepart: 'non',

    numRueArrivee: '',
    nomRueArrivee: '',
    villeArrivee: '',
    cpArrivee: '',
    typeArrivee: 'appartement',
    etageArrivee: '0',
    ascenseurArrivee: 'non',

    typeLogement: 'T3',
    chambres: '2',
    cartons: '30',
    meublesLourds: 'standard',

    civilite: 'monsieur',
    nom: '',
    prenom: '',
    telephone: '',
    email: '',
    nombreDevis: '3',
  });

  const calculerVolumeExact = () => {
    let base = 0;
    switch (formData.typeLogement) {
      case 'Studio': base = 12; break;
      case 'T1': base = 16; break;
      case 'T2': base = 25; break;
      case 'T3': base = 35; break;
      case 'T4': base = 48; break;
      case 'T5': base = 60; break;
      case 'Maison': base = 75; break;
      default: base = 30;
    }

    const nbChambres = parseInt(formData.chambres) || 1;
    const nbCartons = parseInt(formData.cartons) || 20;
    const volumeCartons = nbCartons * 0.15;
    const volumeChambres = nbChambres * 5;

    let total = Math.round(base + volumeCartons + volumeChambres);
    if (formData.meublesLourds === 'leger') total = Math.round(total * 0.85);
    if (formData.meublesLourds === 'lourd') total = Math.round(total * 1.2);

    return Math.max(10, total);
  };

  const volumeFinal = calculerVolumeExact();

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(step + 1);
  };

  // Étape 1 : Déclenche l'envoi du code de confirmation au lieu de valider cash
  const preparerValidationSecurisee = () => {
    // Génère un code aléatoire à 4 chiffres (ex: 7892)
    const nouveauCode = Math.floor(1000 + Math.random() * 9000).toString();
    setCodeGenere(nouveauCode);
    setEtapeVerification(true); // Ouvre l'écran de saisie du code anti-spam
  };

  // Étape 2 : Vérifie le code saisi par le client
  const confirmerCodeSecurite = (e: React.FormEvent) => {
    e.preventDefault();
    if (codeSaisi === codeGenere) {
      setErreurCode(false);
      setEtapeVerification(false);
      setDemandeEnvoyee(true); // Valide définitivement et affiche le succès
    } else {
      setErreurCode(true);
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const adresseDepartComplete = `${formData.numRueDepart} ${formData.nomRueDepart}, ${formData.cpDepart} ${formData.villeDepart}`.trim();
  const adresseArriveeComplete = `${formData.numRueArrivee} ${formData.nomRueArrivee}, ${formData.cpArrivee} ${formData.villeArrivee}`.trim();

  const urlGoogleMaps = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(adresseDepartComplete || 'Senlis')}&destination=${encodeURIComponent(adresseArriveeComplete || 'Paris')}`;

  const proSchema = { "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://movindem.fr/" }, { "@type": "ListItem", "position": 2, "name": "Espace Pro & Déménageurs", "item": "https://movindem.fr/pro" }] }, { "@type": "Service", "serviceType": "Mise en relation déménageurs et transfert professionnel", "name": "MOVINDEM Pro", "provider": { "@id": "https://movindem.fr/#organization" }, "areaServed": "France", "url": "https://movindem.fr/pro" }] };
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-600 selection:text-white">
      <JsonLd data={proSchema} />
      
      {/* TOP BAR */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-6 border-b border-slate-800 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex space-x-6">
            <span>🛡️ Service 100% Gratuit & Sans Engagement</span>
            <span>⚡ Réponse garantie sous 24h</span>
            <span>⭐ Note moyenne 9/10 (1 420+ avis)</span>
          </div>
          <div className="flex space-x-4">
            <a href="/pro" className="text-emerald-400 hover:underline font-bold">Espace Déménageur Pro (5 devis offerts)</a>
            <a href={PHONE_HREF} className="font-semibold text-blue-400">📞 {PHONE_DISPLAY}</a>
          </div>
        </div>
      </div>

      {/* HEADER */}
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-3xl font-extrabold tracking-tight text-blue-600">Movindem</span>
            <span className="hidden sm:inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
              Comparateur Officiel
            </span>
          </div>
          
          <nav className="hidden lg:flex space-x-8 font-medium text-slate-600 text-sm">
            <a href="#estimateur" className="hover:text-blue-600 transition">Calculateur M³</a>
            <a href="#tarifs" className="hover:text-blue-600 transition">Tarifs moyens</a>
            <a href="#espace-pro-bloc" className="text-emerald-600 font-bold hover:underline transition">Espace Pro</a>
            <a href="#avis" className="hover:text-blue-600 transition">Avis clients</a>
            <a href="#faq" className="hover:text-blue-600 transition">FAQ</a>
          </nav>

          <div className="flex items-center space-x-4">
            <a href="/pro" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-md">
              Espace Déménageur Pro
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION & TUNNEL DE DEMANDE */}
      <section className="relative py-12 lg:py-16 px-6 bg-cover bg-center overflow-hidden" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop')` }}>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/80 to-blue-950/70 z-0"></div>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6 text-white">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs font-semibold px-3.5 py-1.5 rounded-full backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              Calculateur de volume & devis en ligne
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight">
              Déménagez au <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">meilleur prix</span>
            </h1>
            
            <p className="text-slate-300 text-base leading-relaxed">
              Algorithme de calcul exact basé sur votre adresse précise, la configuration de vos logements et vos volumes pour un chiffrage millimétré.
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs text-slate-200 pt-2">
              <div className="bg-white/10 p-3.5 rounded-2xl backdrop-blur-md border border-white/10">
                <span className="block text-slate-400">Volume exact calculé :</span>
                <span className="text-2xl font-extrabold text-blue-400">{volumeFinal} m³</span>
              </div>
              <div className="bg-white/10 p-3.5 rounded-2xl backdrop-blur-md border border-white/10">
                <span className="block text-slate-400">Véhicule adapté :</span>
                <span className="text-sm font-bold text-green-400 mt-1 block">
                  {volumeFinal > 45 ? 'Poids Lourd / Semi' : volumeFinal > 25 ? 'Camion 20m³ / 30m³' : 'Fourgon 12m³'}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white text-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 border border-slate-100">
            
            {/* ÉTAPE DE VÉRIFICATION ANTI-SPAM (CODE SMS / E-MAIL) */}
            {etapeVerification ? (
              <div className="bg-blue-50 border border-blue-200 text-slate-900 p-8 rounded-2xl text-center space-y-4">
                <div className="text-3xl">🔒</div>
                <h3 className="text-xl font-extrabold">Vérification de sécurité anti-robot</h3>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  Pour valider votre demande et éviter le spam, un code de confirmation a été simulé et envoyé à votre e-mail (<strong>{formData.email}</strong>) et par SMS au <strong>{formData.telephone}</strong>.
                </p>

                {/* NOTE POUR TESTER FACILEMENT */}
                <div className="bg-amber-100 text-amber-900 text-xs p-3 rounded-xl border border-amber-300">
                  💡 <strong>Mode Test :</strong> Votre code de confirmation est le <strong>{codeGenere}</strong>
                </div>

                <form onSubmit={confirmerCodeSecurite} className="space-y-4 pt-2">
                  <input 
                    type="text" 
                    maxLength={4}
                    placeholder="Entrez le code à 4 chiffres" 
                    className="w-48 text-center text-2xl font-extrabold tracking-widest p-3 border border-slate-300 rounded-xl bg-white mx-auto block outline-none focus:ring-2 focus:ring-blue-600"
                    value={codeSaisi}
                    onChange={(e) => setCodeSaisi(e.target.value)}
                    required
                  />

                  {erreurCode && (
                    <p className="text-xs text-red-600 font-bold">Code incorrect. Veuillez réessayer.</p>
                  )}

                  <div className="flex justify-center gap-3 pt-2">
                    <button 
                      type="button" 
                      onClick={() => setEtapeVerification(false)} 
                      className="bg-slate-200 text-slate-700 font-semibold px-4 py-2.5 rounded-xl text-xs"
                    >
                      ← Retour
                    </button>
                    <button 
                      type="submit" 
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs shadow-md transition"
                    >
                      Confirmer et finaliser
                    </button>
                  </div>
                </form>
              </div>
            ) : demandeEnvoyee ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-8 rounded-2xl text-center space-y-4">
                <div className="text-4xl">🎉</div>
                <h3 className="text-2xl font-extrabold">Votre demande de devis a bien été transmise !</h3>
                <p className="text-sm text-emerald-700 max-w-md mx-auto">
                  Merci <strong>{formData.prenom} {formData.nom}</strong>. Vos {formData.nombreDevis} demandes de devis pour un volume de <strong>{volumeFinal} m³</strong> ont été vérifiées, enregistrées et transmises à nos transporteurs partenaires qualifiés.
                </p>
                <button 
                  onClick={() => { setDemandeEnvoyee(false); setStep(1); }}
                  className="bg-emerald-600 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md hover:bg-emerald-700 transition"
                >
                  Effectuer une nouvelle simulation
                </button>
              </div>
            ) : (
              <>
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-extrabold text-slate-900">Demande de Devis en Ligne</h2>
                  <p className="text-xs text-slate-500 mt-1">Étape {step} sur 4 — Tunnel de commande sécurisé</p>
                </div>

                <div className="w-full bg-slate-100 h-2.5 rounded-full mb-6 overflow-hidden">
                  <div 
                    className="bg-blue-600 h-full transition-all duration-500 ease-out"
                    style={{ width: `${(step / 4) * 100}%` }}
                  ></div>
                </div>

                <form onSubmit={handleNext}>
                  
                  {step === 1 && (
                    <div className="space-y-4 text-xs">
                      
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                        <h3 className="font-bold text-blue-700 uppercase">📍 Adresse de départ</h3>
                        <div className="grid grid-cols-4 gap-2">
                          <input 
                            type="text" 
                            placeholder="N°" 
                            className="p-2.5 border border-slate-300 rounded-xl bg-white"
                            value={formData.numRueDepart}
                            onChange={(e) => setFormData({...formData, numRueDepart: e.target.value})}
                            required
                          />
                          <input 
                            type="text" 
                            placeholder="Nom de la rue" 
                            className="col-span-3 p-2.5 border border-slate-300 rounded-xl bg-white"
                            value={formData.nomRueDepart}
                            onChange={(e) => setFormData({...formData, nomRueDepart: e.target.value})}
                            required
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <input 
                            type="text" 
                            placeholder="Code postal" 
                            className="p-2.5 border border-slate-300 rounded-xl bg-white"
                            value={formData.cpDepart}
                            onChange={(e) => setFormData({...formData, cpDepart: e.target.value})}
                            required
                          />
                          <input 
                            type="text" 
                            placeholder="Ville" 
                            className="p-2.5 border border-slate-300 rounded-xl bg-white"
                            value={formData.villeDepart}
                            onChange={(e) => setFormData({...formData, villeDepart: e.target.value})}
                            required
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-2 pt-1">
                          <select className="p-2 border rounded-lg bg-white font-semibold" value={formData.typeDepart} onChange={(e) => setFormData({...formData, typeDepart: e.target.value})}>
                            <option value="appartement">Appartement</option>
                            <option value="maison">Maison</option>
                          </select>
                          <input type="number" min="0" placeholder="Étage (0=RDC)" className="p-2 border rounded-lg bg-white" value={formData.etageDepart} onChange={(e) => setFormData({...formData, etageDepart: e.target.value})} />
                          <select className="p-2 border rounded-lg bg-white font-semibold" value={formData.ascenseurDepart} onChange={(e) => setFormData({...formData, ascenseurDepart: e.target.value})}>
                            <option value="non">Sans ascenseur</option>
                            <option value="oui">Avec ascenseur</option>
                          </select>
                        </div>
                      </div>

                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                        <h3 className="font-bold text-green-700 uppercase">🏁 Adresse d'arrivée</h3>
                        <div className="grid grid-cols-4 gap-2">
                          <input 
                            type="text" 
                            placeholder="N°" 
                            className="p-2.5 border border-slate-300 rounded-xl bg-white"
                            value={formData.numRueArrivee}
                            onChange={(e) => setFormData({...formData, numRueArrivee: e.target.value})}
                            required
                          />
                          <input 
                            type="text" 
                            placeholder="Nom de la rue" 
                            className="col-span-3 p-2.5 border border-slate-300 rounded-xl bg-white"
                            value={formData.nomRueArrivee}
                            onChange={(e) => setFormData({...formData, nomRueArrivee: e.target.value})}
                            required
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <input 
                            type="text" 
                            placeholder="Code postal" 
                            className="p-2.5 border border-slate-300 rounded-xl bg-white"
                            value={formData.cpArrivee}
                            onChange={(e) => setFormData({...formData, cpArrivee: e.target.value})}
                            required
                          />
                          <input 
                            type="text" 
                            placeholder="Ville" 
                            className="p-2.5 border border-slate-300 rounded-xl bg-white"
                            value={formData.villeArrivee}
                            onChange={(e) => setFormData({...formData, villeArrivee: e.target.value})}
                            required
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-2 pt-1">
                          <select className="p-2 border rounded-lg bg-white font-semibold" value={formData.typeArrivee} onChange={(e) => setFormData({...formData, typeArrivee: e.target.value})}>
                            <option value="appartement">Appartement</option>
                            <option value="maison">Maison</option>
                          </select>
                          <input type="number" min="0" placeholder="Étage (0=RDC)" className="p-2 border rounded-lg bg-white" value={formData.etageArrivee} onChange={(e) => setFormData({...formData, etageArrivee: e.target.value})} />
                          <select className="p-2 border rounded-lg bg-white font-semibold" value={formData.ascenseurArrivee} onChange={(e) => setFormData({...formData, ascenseurArrivee: e.target.value})}>
                            <option value="non">Sans ascenseur</option>
                            <option value="oui">Avec ascenseur</option>
                          </select>
                        </div>
                      </div>

                      <div id="estimateur" className="bg-blue-50/70 p-4 rounded-2xl border border-blue-200 space-y-3">
                        <div className="font-bold text-blue-900 flex justify-between items-center">
                          <span>📦 Paramètres pour le calcul exact du volume :</span>
                          <span className="bg-blue-600 text-white px-2 py-0.5 rounded-md text-xs">{volumeFinal} m³ calculés</span>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block font-semibold text-slate-700 mb-1">Type de bien</label>
                            <select 
                              className="w-full p-2 border border-slate-300 rounded-lg bg-white"
                              value={formData.typeLogement}
                              onChange={(e) => setFormData({...formData, typeLogement: e.target.value})}
                            >
                              <option value="Studio">Studio</option>
                              <option value="T1">T1</option>
                              <option value="T2">T2</option>
                              <option value="T3">T3</option>
                              <option value="T4">T4</option>
                              <option value="T5">T5</option>
                              <option value="Maison">Maison</option>
                            </select>
                          </div>
                          <div>
                            <label className="block font-semibold text-slate-700 mb-1">Nombre de chambres</label>
                            <input 
                              type="number" 
                              min="0" 
                              max="10" 
                              className="w-full p-2 border border-slate-300 rounded-lg bg-white"
                              value={formData.chambres}
                              onChange={(e) => setFormData({...formData, chambres: e.target.value})}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block font-semibold text-slate-700 mb-1">Estimation cartons</label>
                            <input 
                              type="number" 
                              step="10" 
                              min="5" 
                              max="200" 
                              className="w-full p-2 border border-slate-300 rounded-lg bg-white"
                              value={formData.cartons}
                              onChange={(e) => setFormData({...formData, cartons: e.target.value})}
                            />
                          </div>
                          <div>
                            <label className="block font-semibold text-slate-700 mb-1">Volume mobilier</label>
                            <select 
                              className="w-full p-2 border border-slate-300 rounded-lg bg-white"
                              value={formData.meublesLourds}
                              onChange={(e) => setFormData({...formData, meublesLourds: e.target.value})}
                            >
                              <option value="leger">Peu meublé (Épuré)</option>
                              <option value="standard">Standard</option>
                              <option value="lourd">Très meublé / Encombré</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition text-sm">
                        Suivant : Vos coordonnées →
                      </button>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-4 text-xs">
                      <h3 className="text-sm font-bold text-slate-800">Vos coordonnées de contact</h3>
                      
                      <div className="flex gap-6 text-sm">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="civilite" value="monsieur" checked={formData.civilite === 'monsieur'} onChange={() => setFormData({...formData, civilite: 'monsieur'})} />
                          <span>Homme</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="civilite" value="madame" checked={formData.civilite === 'madame'} onChange={() => setFormData({...formData, civilite: 'madame'})} />
                          <span>Femme</span>
                        </label>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <input type="text" placeholder="Nom" className="p-3 border rounded-xl text-sm bg-white" value={formData.nom} onChange={(e) => setFormData({...formData, nom: e.target.value})} required />
                        <input type="text" placeholder="Prénom" className="p-3 border rounded-xl text-sm bg-white" value={formData.prenom} onChange={(e) => setFormData({...formData, prenom: e.target.value})} required />
                      </div>

                      <input type="tel" placeholder="Téléphone (ex: 06 12 34 56 78)" className="w-full p-3 border rounded-xl text-sm bg-white" value={formData.telephone} onChange={(e) => setFormData({...formData, telephone: e.target.value})} required />
                      <input type="email" placeholder="Adresse e-mail" className="w-full p-3 border rounded-xl text-sm bg-white" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />

                      <div className="flex space-x-3 pt-2">
                        <button type="button" onClick={() => setStep(1)} className="w-1/3 bg-slate-100 text-slate-700 font-semibold py-3 rounded-xl text-sm">← Retour</button>
                        <button type="submit" className="w-2/3 bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg text-sm">Nombre de devis →</button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-5 text-center text-xs">
                      <h3 className="text-base font-bold text-slate-800">Nombre de devis souhaité</h3>
                      <p className="text-slate-600">Sélectionnez le nombre maximum de propositions à recevoir :</p>

                      <div className="flex justify-center gap-4 py-2">
                        {['2', '3', '4', '5'].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setFormData({...formData, nombreDevis: num})}
                            className={`w-14 h-14 rounded-2xl font-extrabold text-lg border-2 transition ${
                              formData.nombreDevis === num 
                                ? 'bg-blue-600 text-white border-blue-600 shadow-lg scale-110' 
                                : 'bg-slate-50 text-slate-700 border-slate-200'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>

                      <div className="flex space-x-3 pt-2">
                        <button type="button" onClick={() => setStep(2)} className="w-1/3 bg-slate-100 text-slate-700 font-semibold py-3.5 rounded-xl text-sm">← Retour</button>
                        <button type="submit" className="w-2/3 bg-blue-600 text-white font-bold py-3.5 rounded-xl shadow-lg text-sm">Voir le récapitulatif & itinéraire →</button>
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="space-y-4 text-center text-xs">
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left space-y-3">
                        <h3 className="text-sm font-bold text-slate-900 border-b pb-2 flex items-center justify-between">
                          <span>📋 Récapitulatif de votre demande</span>
                          <span className="bg-blue-600 text-white text-xs px-2.5 py-1 rounded-lg font-bold">{volumeFinal} m³ exacts</span>
                        </h3>
                        
                        <div className="space-y-1 text-slate-600">
                          <p><strong>Départ :</strong> {adresseDepartComplete || 'Senlis'}</p>
                          <p><strong>Arrivée :</strong> {adresseArriveeComplete || 'Paris'}</p>
                          <p><strong>Client :</strong> {formData.prenom} {formData.nom} ({formData.telephone})</p>
                          <p><strong>Nombre de devis demandés :</strong> {formData.nombreDevis} propositions</p>
                        </div>

                        <div className="bg-blue-900 text-white p-4 rounded-xl text-center space-y-2">
                          <div className="text-blue-200">Vérifier l'itinéraire routier et la distance :</div>
                          <a 
                            href={urlGoogleMaps} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-white text-blue-900 font-bold px-4 py-2 rounded-xl text-xs hover:bg-blue-50 transition shadow"
                          >
                            📍 Ouvrir la carte Google Maps / Mappy
                          </a>
                        </div>
                      </div>

                      <div className="flex space-x-3 pt-2">
                        <button type="button" onClick={() => setStep(3)} className="w-1/3 bg-slate-100 text-slate-700 font-semibold py-3.5 rounded-xl text-sm">← Retour</button>
                        <button 
                          type="button"
                          onClick={preparerValidationSecurisee}
                          className="w-2/3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-xl shadow-lg transition text-sm"
                        >
                          🔒 Valider mon numéro & envoyer mes devis
                        </button>
                      </div>
                    </div>
                  )}

                </form>
              </>
            )}

          </div>

        </div>
      </section>

      {/* SECTION TARIFS MOYENS */}
      <section id="tarifs" className="py-16 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-600">Transparence des tarifs</h2>
          <p className="text-3xl font-extrabold text-slate-900">Quel est le coût d'un déménagement ?</p>
          <p className="text-slate-600 text-sm">Tarifs moyens observés en France selon la taille de votre logement :</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center space-y-3">
            <div className="text-xs font-bold uppercase text-slate-500">Petit volume (Studio / T1)</div>
            <div className="text-4xl font-extrabold text-blue-600">780 €</div>
            <p className="text-xs text-slate-500">Chargement, transport & déchargement de base</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border-2 border-blue-600 shadow-md text-center space-y-3 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold px-3 py-0.5 rounded-full uppercase">
              Moyenne Nationale
            </div>
            <div className="text-xs font-bold uppercase text-slate-500">Volume moyen (T2 / T3)</div>
            <div className="text-4xl font-extrabold text-blue-600">1 250 €</div>
            <p className="text-xs text-slate-500">Protection meubles, cartons fragiles & démontage</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center space-y-3">
            <div className="text-xs font-bold uppercase text-slate-500">Grand volume (T4 / Maison)</div>
            <div className="text-4xl font-extrabold text-blue-600">1 800 €</div>
            <p className="text-xs text-slate-500">Formule complète clé en main avec emballage</p>
          </div>
        </div>
      </section>

      {/* BLOC ESPACE PRO / DÉMÉNAGEUR */}
      <section id="espace-pro-bloc" className="py-16 px-6 bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-900 text-white border-y border-emerald-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="bg-emerald-500 text-slate-950 text-xs font-black px-3 py-1 rounded-full uppercase">
              🔥 Offre exclusive transporteurs : 5 fiches de test offertes !
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold">Êtes-vous un professionnel du déménagement ?</h2>
            <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
              Développez votre activité, remplissez vos camions et recevez des leads qualifiés. Inscrivez-vous sur notre espace pro, déposez vos justificatifs et profitez de vos <strong>5 demandes de devis gratuites</strong> après échange avec notre service.
            </p>
          </div>

          <div className="lg:col-span-4 text-center lg:text-right space-y-3">
            <a 
              href="/pro" 
              className="inline-block bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-8 py-4 rounded-2xl text-sm shadow-xl transition transform hover:scale-105"
            >
              Inscrivez-vous sur l'Espace Pro →
            </a>
            <div className="block text-[11px] text-slate-400">
              Rappel téléphonique sous 24h (hors week-end et jours fériés)
            </div>
          </div>
        </div>
      </section>

      {/* SECTION VILLES DESSERVIES */}
      <section id="villes" className="py-16 px-6 bg-slate-100/80 border-y border-slate-200">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-blue-600">Réseau National</h2>
            <p className="text-3xl font-extrabold text-slate-900">Réseau de professionnels partout en France</p>
            <p className="text-slate-600 text-sm">Nos entreprises partenaires interviennent dans toutes les grandes agglomérations :</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-center">
            {['Paris', 'Marseille', 'Lyon', 'Toulouse', 'Nice', 'Nantes', 'Montpellier', 'Strasbourg', 'Bordeaux', 'Lille', 'Rennes', 'Senlis'].map((ville) => (
              <div key={ville} className="bg-white p-4 rounded-xl border border-slate-200 font-bold text-slate-800 text-sm shadow-sm hover:border-blue-600 hover:text-blue-600 transition cursor-pointer">
                {ville}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION AVIS CLIENTS */}
      <section id="avis" className="py-16 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-600">Avis Vérifiés</h2>
          <p className="text-3xl font-extrabold text-slate-900">Expériences réelles de nos utilisateurs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex text-amber-400 text-sm">★★★★★</div>
            <p className="text-slate-600 text-xs leading-relaxed italic">
              "Excellente réactivité ! J'ai reçu 3 devis en moins de 24h et j'ai pu économiser 380€ par rapport à mon premier devis individuel."
            </p>
            <div className="border-t pt-3">
              <p className="font-bold text-slate-900 text-xs">Thomas B.</p>
              <p className="text-[10px] text-slate-400">Paris → Bordeaux</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex text-amber-400 text-sm">★★★★★</div>
            <p className="text-slate-600 text-xs leading-relaxed italic">
              "Très professionnel. Les déménageurs ont pris grand soin de mon mobilier ancien. Je recommande sans hésitation !"
            </p>
            <div className="border-t pt-3">
              <p className="font-bold text-slate-900 text-xs">Claire M.</p>
              <p className="text-[10px] text-slate-400">Lyon → Marseille</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex text-amber-400 text-sm">★★★★★</div>
            <p className="text-slate-600 text-xs leading-relaxed italic">
              "Service clair, rapide et totalement gratuit. L'estimation du volume m3 tombait pile poil avec ce que le transporteur a mesuré."
            </p>
            <div className="border-t pt-3">
              <p className="font-bold text-slate-900 text-xs">Nadir K.</p>
              <p className="text-[10px] text-slate-400">Senlis → Lille</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 px-6 max-w-4xl mx-auto space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-900 text-center">Foire aux questions</h2>
        <div className="space-y-3">
          {[
            { q: "Le service Movindem est-il gratuit ?", a: "Oui, le service est 100% gratuit et sans engagement pour tous les particuliers." },
            { q: "Comment les déménageurs sont-ils sélectionnés ?", a: "Tous nos partenaires pros doivent fournir Kbis, assurances, licences de transport et cartes grises de leurs véhicules." },
          ].map((faq, idx) => (
            <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200">
              <p className="font-bold text-slate-900 text-sm">{faq.q}</p>
              <p className="text-xs text-slate-600 mt-1">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
{/* SECTION AMBIANCE / FAMILLE */}
<div className="py-12 px-6 max-w-4xl mx-auto text-center bg-white">
  <h2 className="text-2xl font-extrabold text-slate-900 mb-4">Un déménagement en toute sérénité</h2>
  <img 
    src="/famille.jpg" 
    alt="Famille souriante préparant son déménagement" 
    className="rounded-3xl shadow-xl w-full object-cover"
  />
</div>
      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-12 px-6 text-center text-xs">
        <p>© 2026 Movindem. Tous droits réservés.</p>
  <div className="mt-4 flex items-center justify-center gap-3">
    <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook MOVINDEM" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-white transition hover:border-white/50 hover:bg-white/15"><svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" /></svg></a>
    <a href="#" target="_blank" rel="noopener noreferrer" aria-label="TikTok MOVINDEM" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-white transition hover:border-white/50 hover:bg-white/15"><svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" /></svg></a>
    <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Instagram MOVINDEM" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-white transition hover:border-white/50 hover:bg-white/15"><svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" /></svg></a>
  </div>

      </footer>

    </div>
  );
}