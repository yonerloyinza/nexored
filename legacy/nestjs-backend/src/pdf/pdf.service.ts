import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import PDFDocument = require('pdfkit');
import { StorageService } from '../storage/storage.service';

@Injectable()
export class PdfService {
  constructor(
    private configService: ConfigService,
    private storageService: StorageService,
  ) {}

  async generateTicketPdf(data: {
    orderId: string;
    businessName: string;
    businessAddress?: string;
    businessPhone?: string;
    customerName?: string;
    customerPhone: string;
    items: { name: string; quantity: number; unitPrice: number; totalPrice: number; currency: string }[];
    finalPrice: number;
    currency: string;
    qrToken: string;
    createdAt: Date;
    expiresAt: Date;
    deliveryType: string;
    deliveryAddress?: string;
  }): Promise<string> {
    return new Promise((resolve, reject) => {
      const doc = new PDFDocument({ size: 'A4', margin: 50 });
      const chunks: Buffer[] = [];

      doc.on('data', (chunk: Buffer) => chunks.push(chunk));
      doc.on('end', async () => {
        try {
          const pdfBuffer = Buffer.concat(chunks);
          const url = await this.storageService.uploadTicketPdf(pdfBuffer, data.orderId);
          resolve(url);
        } catch (error) {
          reject(error);
        }
      });
      doc.on('error', reject);

      // Header
      doc.fontSize(24).font('Helvetica-Bold').text('NEXORED', { align: 'center' });
      doc.fontSize(12).font('Helvetica').text('Tu inventario en manos de toda la ciudad', { align: 'center' });
      doc.moveDown(1);

      // Business info
      doc.fontSize(16).font('Helvetica-Bold').text(data.businessName, { align: 'center' });
      if (data.businessAddress) {
        doc.fontSize(10).font('Helvetica').text(data.businessAddress, { align: 'center' });
      }
      if (data.businessPhone) {
        doc.fontSize(10).font('Helvetica').text(`Tel: ${data.businessPhone}`, { align: 'center' });
      }
      doc.moveDown(1);

      // Divider
      doc.moveTo(50, doc.y).lineTo(545, doc.y).stroke();
      doc.moveDown(1);

      // Order info
      doc.fontSize(12).font('Helvetica-Bold').text('DETALLES DEL PEDIDO');
      doc.moveDown(0.5);
      doc.fontSize(10).font('Helvetica');
      doc.text(`Pedido: ${data.orderId.slice(0, 8)}...${data.orderId.slice(-8)}`);
      doc.text(`Fecha: ${data.createdAt.toLocaleDateString('es-CU', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}`);
      doc.text(`Expira: ${data.expiresAt.toLocaleDateString('es-CU', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}`);
      doc.text(`Tipo: ${data.deliveryType === 'DELIVERY' ? 'Entrega a domicilio' : 'Retiro en tienda'}`);
      if (data.customerName) {
        doc.text(`Cliente: ${data.customerName}`);
      }
      doc.text(`Teléfono: ${data.customerPhone}`);
      if (data.deliveryAddress) {
        doc.text(`Dirección de entrega: ${data.deliveryAddress}`);
      }
      doc.moveDown(1);

      // Items table
      doc.fontSize(12).font('Helvetica-Bold').text('ARTÍCULOS');
      doc.moveDown(0.5);

      // Table header
      const tableTop = doc.y;
      doc.fontSize(10).font('Helvetica-Bold');
      doc.text('Artículo', 50, tableTop, { width: 250 });
      doc.text('Cant.', 300, tableTop, { width: 50, align: 'center' });
      doc.text('Precio Unit.', 350, tableTop, { width: 100, align: 'right' });
      doc.text('Total', 450, tableTop, { width: 95, align: 'right' });

      doc.moveTo(50, tableTop + 15).lineTo(545, tableTop + 15).stroke();

      let y = tableTop + 20;
      doc.font('Helvetica');
      for (const item of data.items) {
        doc.text(item.name, 50, y, { width: 250 });
        doc.text(item.quantity.toString(), 300, y, { width: 50, align: 'center' });
        doc.text(`${(item.unitPrice / 100).toFixed(2)}`, 350, y, { width: 100, align: 'right' });
        doc.text(`${(item.totalPrice / 100).toFixed(2)}`, 450, y, { width: 95, align: 'right' });
        y += 20;
      }

      doc.moveTo(50, y).lineTo(545, y).stroke();
      y += 10;

      // Total
      doc.font('Helvetica-Bold');
      doc.text('TOTAL', 350, y, { width: 100, align: 'right' });
      doc.text(`${(data.finalPrice / 100).toFixed(2)} ${data.currency}`, 450, y, { width: 95, align: 'right' });

      doc.moveDown(2);

      // QR Code placeholder (text representation)
      doc.fontSize(10).font('Helvetica').text(`QR Token: ${data.qrToken}`, { align: 'center' });
      doc.text('Escanea este código en el local para procesar tu pedido', { align: 'center' });

      doc.moveDown(2);

      // Footer
      doc.fontSize(8).font('Helvetica').text(
        'Generado por NEXORED - Tu inventario en manos de toda la ciudad',
        { align: 'center' },
      );
      doc.text('Este documento es un comprobante de tu pedido. Conserva este ticket.', { align: 'center' });

      doc.end();
    });
  }
}