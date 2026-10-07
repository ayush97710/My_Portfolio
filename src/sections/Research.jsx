import React from 'react';
import { motion } from 'framer-motion';
import { FaBookOpen, FaFilePdf, FaAward, FaExternalLinkAlt, FaCheckCircle } from 'react-icons/fa';

const researchData = [
  {
    id: 1,
    title: 'Automated Detection of Tomato Leaf Blight Using Convolutional Neural Networks and Image Processing Techniques',
    author: 'Ayush Kumar',
    journal: 'International Journal for Research in Applied Science & Engineering Technology (IJRASET)',
    publicationDetails: 'Volume 13, Issue IV | April 2025',
    paperId: 'IJRASET69313',
    issn: '2321-9653',
    impactFactor: '7.429',
    indexing: 'Indexed in Crossref, Copernicus & Thomson Reuters',
    description:
      'Engineered an automated deep learning framework utilizing Convolutional Neural Networks (CNN) and digital image processing to detect and classify Tomato Leaf Blight disease at early stages, enabling timely crop intervention and enhanced agricultural yields.',
    tags: ['Convolutional Neural Networks', 'Deep Learning', 'Image Processing', 'Computer Vision', 'Python'],
    paperLink: 'https://drive.google.com/file/d/1VJG1jjpLIA1Qbcqs-Fhk3ymJ6j-nFCM8/view?usp=sharing', 
    certificateLink: 'https://drive.google.com/file/d/1uAyWO56K6xgjT8Xx0L3VnKInQFDzv0xb/view?usp=sharing' 
  }
];

const Research = () => {
  return (
    <section id="research" className="py-20 px-6 bg-dark/50 relative">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="section-title mb-3">
            Research & <span className="text-cyan-neon">Publications</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            Peer-reviewed academic research papers and certified technical contributions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8">
          {researchData.map((paper, index) => (
            <motion.div
              key={paper.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 md:p-8 relative overflow-hidden group border border-white/10 hover:border-cyan-neon/40 transition-all duration-300"
            >
              {/* Decorative background glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-neon/5 rounded-full blur-3xl group-hover:bg-cyan-neon/10 transition-all pointer-events-none" />

              {/* Header Badges */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs uppercase tracking-wider text-cyan-neon font-semibold px-3 py-1 bg-cyan-neon/10 rounded-full flex items-center gap-1.5 border border-cyan-neon/20">
                    <FaCheckCircle className="text-xs" /> Peer-Reviewed Journal
                  </span>
                  <span className="text-xs font-medium text-gray-300 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                    Paper ID: {paper.paperId}
                  </span>
                  <span className="text-xs font-medium text-yellow-400/90 bg-yellow-400/10 border border-yellow-400/20 px-3 py-1 rounded-full">
                    Impact Factor: {paper.impactFactor}
                  </span>
                </div>

                <span className="text-xs md:text-sm font-medium text-gray-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                  {paper.publicationDetails}
                </span>
              </div>

              {/* Title & Journal */}
              <div className="mb-4">
                <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-cyan-neon transition-colors leading-snug mb-2">
                  {paper.title}
                </h3>
                <p className="text-sm md:text-base text-cyan-neon/90 font-medium">
                  {paper.journal}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Author: <span className="text-white font-medium">{paper.author}</span> • ISSN: {paper.issn} • {paper.indexing}
                </p>
              </div>

              {/* Abstract */}
              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6 bg-white/[0.02] p-4 rounded-xl border border-white/5">
                <span className="text-white font-semibold">Abstract: </span>
                {paper.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {paper.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 bg-white/5 rounded-full text-gray-300 border border-white/5 hover:border-cyan-neon/30 transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons for Document & Certificate */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
                <a
                  href={paper.paperLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
                    paper.paperLink !== '#'
                      ? 'bg-cyan-neon/15 hover:bg-cyan-neon text-cyan-neon hover:text-dark hover:shadow-[0_0_15px_rgba(0,238,255,0.4)]'
                      : 'bg-cyan-neon/20 text-cyan-neon hover:bg-cyan-neon hover:text-dark'
                  }`}
                >
                  <FaFilePdf className="text-base" />
                  <span>Read Paper</span>
                  <FaExternalLinkAlt className="text-xs ml-1" />
                </a>

                <a
                  href={paper.certificateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-sm border border-white/10 hover:border-cyan-neon/40 transition-all duration-300"
                >
                  <FaAward className="text-yellow-400 text-base" />
                  <span>View Certificate</span>
                  <FaExternalLinkAlt className="text-xs ml-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;
