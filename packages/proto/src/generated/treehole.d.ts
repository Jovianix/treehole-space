import * as $protobuf from "protobufjs";
import Long = require("long");

/** Namespace model. */
export namespace model {

    /**
     * Properties of an EmptyRequest.
     * @deprecated Use model.EmptyRequest.$Properties instead.
     */
    interface IEmptyRequest extends model.EmptyRequest.$Properties {
    }

    /** Represents an EmptyRequest. */
    class EmptyRequest {

        /**
         * Constructs a new EmptyRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.EmptyRequest.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /**
         * Creates a new EmptyRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns EmptyRequest instance
         */
        static create(properties: model.EmptyRequest.$Shape): model.EmptyRequest & model.EmptyRequest.$Shape;
        static create(properties?: model.EmptyRequest.$Properties): model.EmptyRequest;

        /**
         * Encodes the specified EmptyRequest message. Does not implicitly {@link model.EmptyRequest.verify|verify} messages.
         * @param message EmptyRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.EmptyRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified EmptyRequest message, length delimited. Does not implicitly {@link model.EmptyRequest.verify|verify} messages.
         * @param message EmptyRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.EmptyRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an EmptyRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.EmptyRequest & model.EmptyRequest.$Shape} EmptyRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.EmptyRequest & model.EmptyRequest.$Shape;

        /**
         * Decodes an EmptyRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.EmptyRequest & model.EmptyRequest.$Shape} EmptyRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.EmptyRequest & model.EmptyRequest.$Shape;

        /**
         * Verifies an EmptyRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an EmptyRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns EmptyRequest
         */
        static fromObject(object: { [k: string]: any }): model.EmptyRequest;

        /**
         * Creates a plain object from an EmptyRequest message. Also converts values to other types if specified.
         * @param message EmptyRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.EmptyRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this EmptyRequest to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for EmptyRequest
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace EmptyRequest {

        /** Properties of an EmptyRequest. */
        interface $Properties {

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of an EmptyRequest. */
        type $Shape = model.EmptyRequest.$Properties;
    }

    /**
     * Properties of a BoolValue.
     * @deprecated Use model.BoolValue.$Properties instead.
     */
    interface IBoolValue extends model.BoolValue.$Properties {
    }

    /** Represents a BoolValue. */
    class BoolValue {

        /**
         * Constructs a new BoolValue.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.BoolValue.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** BoolValue value. */
        value: boolean;

        /**
         * Creates a new BoolValue instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BoolValue instance
         */
        static create(properties: model.BoolValue.$Shape): model.BoolValue & model.BoolValue.$Shape;
        static create(properties?: model.BoolValue.$Properties): model.BoolValue;

        /**
         * Encodes the specified BoolValue message. Does not implicitly {@link model.BoolValue.verify|verify} messages.
         * @param message BoolValue message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.BoolValue.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified BoolValue message, length delimited. Does not implicitly {@link model.BoolValue.verify|verify} messages.
         * @param message BoolValue message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.BoolValue.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a BoolValue message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.BoolValue & model.BoolValue.$Shape} BoolValue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.BoolValue & model.BoolValue.$Shape;

        /**
         * Decodes a BoolValue message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.BoolValue & model.BoolValue.$Shape} BoolValue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.BoolValue & model.BoolValue.$Shape;

        /**
         * Verifies a BoolValue message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a BoolValue message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns BoolValue
         */
        static fromObject(object: { [k: string]: any }): model.BoolValue;

        /**
         * Creates a plain object from a BoolValue message. Also converts values to other types if specified.
         * @param message BoolValue
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.BoolValue, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this BoolValue to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for BoolValue
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace BoolValue {

        /** Properties of a BoolValue. */
        interface $Properties {

            /** BoolValue value */
            value?: (boolean|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a BoolValue. */
        type $Shape = model.BoolValue.$Properties;
    }

    /**
     * Properties of a UInt64Value.
     * @deprecated Use model.UInt64Value.$Properties instead.
     */
    interface IUInt64Value extends model.UInt64Value.$Properties {
    }

    /** Represents a UInt64Value. */
    class UInt64Value {

        /**
         * Constructs a new UInt64Value.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.UInt64Value.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** UInt64Value value. */
        value: (number|Long);

        /**
         * Creates a new UInt64Value instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UInt64Value instance
         */
        static create(properties: model.UInt64Value.$Shape): model.UInt64Value & model.UInt64Value.$Shape;
        static create(properties?: model.UInt64Value.$Properties): model.UInt64Value;

        /**
         * Encodes the specified UInt64Value message. Does not implicitly {@link model.UInt64Value.verify|verify} messages.
         * @param message UInt64Value message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.UInt64Value.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified UInt64Value message, length delimited. Does not implicitly {@link model.UInt64Value.verify|verify} messages.
         * @param message UInt64Value message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.UInt64Value.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UInt64Value message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.UInt64Value & model.UInt64Value.$Shape} UInt64Value
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.UInt64Value & model.UInt64Value.$Shape;

        /**
         * Decodes a UInt64Value message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.UInt64Value & model.UInt64Value.$Shape} UInt64Value
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.UInt64Value & model.UInt64Value.$Shape;

        /**
         * Verifies a UInt64Value message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a UInt64Value message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns UInt64Value
         */
        static fromObject(object: { [k: string]: any }): model.UInt64Value;

        /**
         * Creates a plain object from a UInt64Value message. Also converts values to other types if specified.
         * @param message UInt64Value
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.UInt64Value, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this UInt64Value to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for UInt64Value
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace UInt64Value {

        /** Properties of a UInt64Value. */
        interface $Properties {

            /** UInt64Value value */
            value?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a UInt64Value. */
        type $Shape = model.UInt64Value.$Properties;
    }

    /**
     * Properties of a StringValue.
     * @deprecated Use model.StringValue.$Properties instead.
     */
    interface IStringValue extends model.StringValue.$Properties {
    }

    /** Represents a StringValue. */
    class StringValue {

        /**
         * Constructs a new StringValue.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.StringValue.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** StringValue value. */
        value: string;

        /**
         * Creates a new StringValue instance using the specified properties.
         * @param [properties] Properties to set
         * @returns StringValue instance
         */
        static create(properties: model.StringValue.$Shape): model.StringValue & model.StringValue.$Shape;
        static create(properties?: model.StringValue.$Properties): model.StringValue;

        /**
         * Encodes the specified StringValue message. Does not implicitly {@link model.StringValue.verify|verify} messages.
         * @param message StringValue message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.StringValue.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified StringValue message, length delimited. Does not implicitly {@link model.StringValue.verify|verify} messages.
         * @param message StringValue message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.StringValue.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a StringValue message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.StringValue & model.StringValue.$Shape} StringValue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.StringValue & model.StringValue.$Shape;

        /**
         * Decodes a StringValue message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.StringValue & model.StringValue.$Shape} StringValue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.StringValue & model.StringValue.$Shape;

        /**
         * Verifies a StringValue message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a StringValue message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns StringValue
         */
        static fromObject(object: { [k: string]: any }): model.StringValue;

        /**
         * Creates a plain object from a StringValue message. Also converts values to other types if specified.
         * @param message StringValue
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.StringValue, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this StringValue to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for StringValue
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace StringValue {

        /** Properties of a StringValue. */
        interface $Properties {

            /** StringValue value */
            value?: (string|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a StringValue. */
        type $Shape = model.StringValue.$Properties;
    }

    /**
     * Properties of an Int32Value.
     * @deprecated Use model.Int32Value.$Properties instead.
     */
    interface IInt32Value extends model.Int32Value.$Properties {
    }

    /** Represents an Int32Value. */
    class Int32Value {

        /**
         * Constructs a new Int32Value.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.Int32Value.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Int32Value value. */
        value: number;

        /**
         * Creates a new Int32Value instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Int32Value instance
         */
        static create(properties: model.Int32Value.$Shape): model.Int32Value & model.Int32Value.$Shape;
        static create(properties?: model.Int32Value.$Properties): model.Int32Value;

        /**
         * Encodes the specified Int32Value message. Does not implicitly {@link model.Int32Value.verify|verify} messages.
         * @param message Int32Value message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.Int32Value.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Int32Value message, length delimited. Does not implicitly {@link model.Int32Value.verify|verify} messages.
         * @param message Int32Value message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.Int32Value.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an Int32Value message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.Int32Value & model.Int32Value.$Shape} Int32Value
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.Int32Value & model.Int32Value.$Shape;

        /**
         * Decodes an Int32Value message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.Int32Value & model.Int32Value.$Shape} Int32Value
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.Int32Value & model.Int32Value.$Shape;

        /**
         * Verifies an Int32Value message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an Int32Value message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Int32Value
         */
        static fromObject(object: { [k: string]: any }): model.Int32Value;

        /**
         * Creates a plain object from an Int32Value message. Also converts values to other types if specified.
         * @param message Int32Value
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.Int32Value, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Int32Value to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Int32Value
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Int32Value {

        /** Properties of an Int32Value. */
        interface $Properties {

            /** Int32Value value */
            value?: (number|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of an Int32Value. */
        type $Shape = model.Int32Value.$Properties;
    }

    /**
     * Properties of a Timestamp.
     * @deprecated Use model.Timestamp.$Properties instead.
     */
    interface ITimestamp extends model.Timestamp.$Properties {
    }

    /** Represents a Timestamp. */
    class Timestamp {

        /**
         * Constructs a new Timestamp.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.Timestamp.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Timestamp seconds. */
        seconds: (number|Long);

        /** Timestamp nanos. */
        nanos: number;

        /**
         * Creates a new Timestamp instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Timestamp instance
         */
        static create(properties: model.Timestamp.$Shape): model.Timestamp & model.Timestamp.$Shape;
        static create(properties?: model.Timestamp.$Properties): model.Timestamp;

        /**
         * Encodes the specified Timestamp message. Does not implicitly {@link model.Timestamp.verify|verify} messages.
         * @param message Timestamp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.Timestamp.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Timestamp message, length delimited. Does not implicitly {@link model.Timestamp.verify|verify} messages.
         * @param message Timestamp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.Timestamp.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Timestamp message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.Timestamp & model.Timestamp.$Shape} Timestamp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.Timestamp & model.Timestamp.$Shape;

        /**
         * Decodes a Timestamp message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.Timestamp & model.Timestamp.$Shape} Timestamp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.Timestamp & model.Timestamp.$Shape;

        /**
         * Verifies a Timestamp message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Timestamp message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Timestamp
         */
        static fromObject(object: { [k: string]: any }): model.Timestamp;

        /**
         * Creates a plain object from a Timestamp message. Also converts values to other types if specified.
         * @param message Timestamp
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.Timestamp, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Timestamp to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Timestamp
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Timestamp {

        /** Properties of a Timestamp. */
        interface $Properties {

            /** Timestamp seconds */
            seconds?: (number|Long|null);

            /** Timestamp nanos */
            nanos?: (number|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Timestamp. */
        type $Shape = model.Timestamp.$Properties;
    }

    /**
     * Properties of an Any.
     * @deprecated Use model.Any.$Properties instead.
     */
    interface IAny extends model.Any.$Properties {
    }

    /** Represents an Any. */
    class Any {

        /**
         * Constructs a new Any.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.Any.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Any typeUrl. */
        typeUrl: string;

        /** Any value. */
        value: Uint8Array;

        /**
         * Creates a new Any instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Any instance
         */
        static create(properties: model.Any.$Shape): model.Any & model.Any.$Shape;
        static create(properties?: model.Any.$Properties): model.Any;

        /**
         * Encodes the specified Any message. Does not implicitly {@link model.Any.verify|verify} messages.
         * @param message Any message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.Any.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Any message, length delimited. Does not implicitly {@link model.Any.verify|verify} messages.
         * @param message Any message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.Any.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an Any message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.Any & model.Any.$Shape} Any
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.Any & model.Any.$Shape;

        /**
         * Decodes an Any message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.Any & model.Any.$Shape} Any
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.Any & model.Any.$Shape;

        /**
         * Verifies an Any message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an Any message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Any
         */
        static fromObject(object: { [k: string]: any }): model.Any;

        /**
         * Creates a plain object from an Any message. Also converts values to other types if specified.
         * @param message Any
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.Any, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Any to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Any
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Any {

        /** Properties of an Any. */
        interface $Properties {

            /** Any typeUrl */
            typeUrl?: (string|null);

            /** Any value */
            value?: (Uint8Array|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of an Any. */
        type $Shape = model.Any.$Properties;
    }

    /** OAuthLoginChannel enum. */
    enum OAuthLoginChannel {

        /** LOGINWITHJACCOUNT value */
        LOGINWITHJACCOUNT = 0,

        /** LOGINWITHSJTUMAIL value */
        LOGINWITHSJTUMAIL = 1
    }

    /** LoginSource enum. */
    enum LoginSource {

        /** LOGINSOURCEIOS value */
        LOGINSOURCEIOS = 0,

        /** LOGINSOURCEANDROID value */
        LOGINSOURCEANDROID = 1,

        /** LOGINSOURCEWEB value */
        LOGINSOURCEWEB = 2
    }

    /** WebSource enum. */
    enum WebSource {

        /** WEBSOURCELOCALHOST value */
        WEBSOURCELOCALHOST = 0,

        /** WEBSOURCEDEVSERVER value */
        WEBSOURCEDEVSERVER = 1,

        /** WEBSOURCEPRODSERVER value */
        WEBSOURCEPRODSERVER = 2
    }

    /** Sort enum. */
    enum Sort {

        /** SORTASC value */
        SORTASC = 0,

        /** SORTDESC value */
        SORTDESC = 1,

        /** SORTPOPULAR value */
        SORTPOPULAR = 2
    }

    /** LoadDirection enum. */
    enum LoadDirection {

        /** LOADDIRECTIONDOWN value */
        LOADDIRECTIONDOWN = 0,

        /** LOADDIRECTIONUP value */
        LOADDIRECTIONUP = 1
    }

    /** RateType enum. */
    enum RateType {

        /** RATETYPENORMAL value */
        RATETYPENORMAL = 0,

        /** RATETYPEHATE value */
        RATETYPEHATE = -1,

        /** RATETYPELIKE value */
        RATETYPELIKE = 1
    }

    /** ThreadStatus enum. */
    enum ThreadStatus {

        /** THREADSTATUSNORMAL value */
        THREADSTATUSNORMAL = 0,

        /** THREADSTATUSHIDE value */
        THREADSTATUSHIDE = 1,

        /** THREADSTATUSCOLLAPSED value */
        THREADSTATUSCOLLAPSED = 2
    }

    /** PostStatus enum. */
    enum PostStatus {

        /** POSTSTATUSNORMAL value */
        POSTSTATUSNORMAL = 0,

        /** POSTSTATUSCOLLAPSED value */
        POSTSTATUSCOLLAPSED = 1,

        /** POSTSTATUSKILLED value */
        POSTSTATUSKILLED = 2,

        /** POSTSTATUSHIDE value */
        POSTSTATUSHIDE = 3
    }

    /** ReportTarget enum. */
    enum ReportTarget {

        /** REPORTTARGETTHREAD value */
        REPORTTARGETTHREAD = 0,

        /** REPORTTARGETPOST value */
        REPORTTARGETPOST = 1
    }

    /** ReportType enum. */
    enum ReportType {

        /** REPORTTYPENORMAL value */
        REPORTTYPENORMAL = 0,

        /** REPORTTYPEPOLITICS value */
        REPORTTYPEPOLITICS = 1,

        /** REPORTTYPEPORN value */
        REPORTTYPEPORN = 2,

        /** REPORTTYPECONTACT value */
        REPORTTYPECONTACT = 3,

        /** REPORTTYPEABUSE value */
        REPORTTYPEABUSE = 4,

        /** REPORTTYPEKY value */
        REPORTTYPEKY = 5
    }

    /**
     * Properties of a Report.
     * @deprecated Use model.Report.$Properties instead.
     */
    interface IReport extends model.Report.$Properties {
    }

    /** Represents a Report. */
    class Report {

        /**
         * Constructs a new Report.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.Report.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Report model. */
        model?: (model.Model.$Properties|null);

        /** Report userId. */
        userId: (number|Long);

        /** Report target. */
        target: model.ReportTarget;

        /** Report type. */
        type: model.ReportType;

        /** Report targetId. */
        targetId: (number|Long);

        /**
         * Creates a new Report instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Report instance
         */
        static create(properties: model.Report.$Shape): model.Report & model.Report.$Shape;
        static create(properties?: model.Report.$Properties): model.Report;

        /**
         * Encodes the specified Report message. Does not implicitly {@link model.Report.verify|verify} messages.
         * @param message Report message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.Report.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Report message, length delimited. Does not implicitly {@link model.Report.verify|verify} messages.
         * @param message Report message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.Report.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Report message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.Report & model.Report.$Shape} Report
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.Report & model.Report.$Shape;

        /**
         * Decodes a Report message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.Report & model.Report.$Shape} Report
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.Report & model.Report.$Shape;

        /**
         * Verifies a Report message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Report message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Report
         */
        static fromObject(object: { [k: string]: any }): model.Report;

        /**
         * Creates a plain object from a Report message. Also converts values to other types if specified.
         * @param message Report
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.Report, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Report to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Report
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Report {

        /** Properties of a Report. */
        interface $Properties {

            /** Report model */
            model?: (model.Model.$Properties|null);

            /** Report userId */
            userId?: (number|Long|null);

            /** Report target */
            target?: (model.ReportTarget|null);

            /** Report type */
            type?: (model.ReportType|null);

            /** Report targetId */
            targetId?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Report. */
        type $Shape = model.Report.$Properties;
    }

    /** IdentityStatus enum. */
    enum IdentityStatus {

        /** IDENTITYSTATUSNORMAL value */
        IDENTITYSTATUSNORMAL = 0,

        /** IDENTITYSTATUSDELETED value */
        IDENTITYSTATUSDELETED = 1,

        /** IDENTITYSTATUSBANNED value */
        IDENTITYSTATUSBANNED = 2
    }

    /** IdentityType enum. */
    enum IdentityType {

        /** IDENTITYTYPENORMAL value */
        IDENTITYTYPENORMAL = 0,

        /** IDENTITYTYPEADMIN value */
        IDENTITYTYPEADMIN = 1
    }

    /** UserStatus enum. */
    enum UserStatus {

        /** USERSTATUSNORMAL value */
        USERSTATUSNORMAL = 0,

        /** USERSTATUSREADONLY value */
        USERSTATUSREADONLY = 1,

        /** USERSTATUSBANNED value */
        USERSTATUSBANNED = 2
    }

    /** UserRole enum. */
    enum UserRole {

        /** USERROLENORMAL value */
        USERROLENORMAL = 0,

        /** USERROLEADMIN value */
        USERROLEADMIN = 1,

        /** USERROLESUPERADMIN value */
        USERROLESUPERADMIN = 2
    }

    /** NotificationType enum. */
    enum NotificationType {

        /** THREADREPLIED value */
        THREADREPLIED = 0,

        /** POSTREPLIED value */
        POSTREPLIED = 1,

        /** SYSTEM value */
        SYSTEM = 2
    }

    /**
     * Properties of a OAuthConfigRequest.
     * @deprecated Use model.OAuthConfigRequest.$Properties instead.
     */
    interface IOAuthConfigRequest extends model.OAuthConfigRequest.$Properties {
    }

    /** Represents a OAuthConfigRequest. */
    class OAuthConfigRequest {

        /**
         * Constructs a new OAuthConfigRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.OAuthConfigRequest.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** OAuthConfigRequest channel. */
        channel: model.OAuthLoginChannel;

        /** OAuthConfigRequest source. */
        source: model.LoginSource;

        /** OAuthConfigRequest account. */
        account: string;

        /**
         * Creates a new OAuthConfigRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OAuthConfigRequest instance
         */
        static create(properties: model.OAuthConfigRequest.$Shape): model.OAuthConfigRequest & model.OAuthConfigRequest.$Shape;
        static create(properties?: model.OAuthConfigRequest.$Properties): model.OAuthConfigRequest;

        /**
         * Encodes the specified OAuthConfigRequest message. Does not implicitly {@link model.OAuthConfigRequest.verify|verify} messages.
         * @param message OAuthConfigRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.OAuthConfigRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified OAuthConfigRequest message, length delimited. Does not implicitly {@link model.OAuthConfigRequest.verify|verify} messages.
         * @param message OAuthConfigRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.OAuthConfigRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a OAuthConfigRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.OAuthConfigRequest & model.OAuthConfigRequest.$Shape} OAuthConfigRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.OAuthConfigRequest & model.OAuthConfigRequest.$Shape;

        /**
         * Decodes a OAuthConfigRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.OAuthConfigRequest & model.OAuthConfigRequest.$Shape} OAuthConfigRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.OAuthConfigRequest & model.OAuthConfigRequest.$Shape;

        /**
         * Verifies a OAuthConfigRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a OAuthConfigRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns OAuthConfigRequest
         */
        static fromObject(object: { [k: string]: any }): model.OAuthConfigRequest;

        /**
         * Creates a plain object from a OAuthConfigRequest message. Also converts values to other types if specified.
         * @param message OAuthConfigRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.OAuthConfigRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this OAuthConfigRequest to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for OAuthConfigRequest
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace OAuthConfigRequest {

        /** Properties of a OAuthConfigRequest. */
        interface $Properties {

            /** OAuthConfigRequest channel */
            channel?: (model.OAuthLoginChannel|null);

            /** OAuthConfigRequest source */
            source?: (model.LoginSource|null);

            /** OAuthConfigRequest account */
            account?: (string|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a OAuthConfigRequest. */
        type $Shape = model.OAuthConfigRequest.$Properties;
    }

    /**
     * Properties of a OAuthConfigResponse.
     * @deprecated Use model.OAuthConfigResponse.$Properties instead.
     */
    interface IOAuthConfigResponse extends model.OAuthConfigResponse.$Properties {
    }

    /** Represents a OAuthConfigResponse. */
    class OAuthConfigResponse {

        /**
         * Constructs a new OAuthConfigResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.OAuthConfigResponse.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** OAuthConfigResponse authorizeUrl. */
        authorizeUrl: string;

        /** OAuthConfigResponse clientId. */
        clientId: string;

        /** OAuthConfigResponse scopes. */
        scopes: string[];

        /**
         * Creates a new OAuthConfigResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OAuthConfigResponse instance
         */
        static create(properties: model.OAuthConfigResponse.$Shape): model.OAuthConfigResponse & model.OAuthConfigResponse.$Shape;
        static create(properties?: model.OAuthConfigResponse.$Properties): model.OAuthConfigResponse;

        /**
         * Encodes the specified OAuthConfigResponse message. Does not implicitly {@link model.OAuthConfigResponse.verify|verify} messages.
         * @param message OAuthConfigResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.OAuthConfigResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified OAuthConfigResponse message, length delimited. Does not implicitly {@link model.OAuthConfigResponse.verify|verify} messages.
         * @param message OAuthConfigResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.OAuthConfigResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a OAuthConfigResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.OAuthConfigResponse & model.OAuthConfigResponse.$Shape} OAuthConfigResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.OAuthConfigResponse & model.OAuthConfigResponse.$Shape;

        /**
         * Decodes a OAuthConfigResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.OAuthConfigResponse & model.OAuthConfigResponse.$Shape} OAuthConfigResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.OAuthConfigResponse & model.OAuthConfigResponse.$Shape;

        /**
         * Verifies a OAuthConfigResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a OAuthConfigResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns OAuthConfigResponse
         */
        static fromObject(object: { [k: string]: any }): model.OAuthConfigResponse;

        /**
         * Creates a plain object from a OAuthConfigResponse message. Also converts values to other types if specified.
         * @param message OAuthConfigResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.OAuthConfigResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this OAuthConfigResponse to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for OAuthConfigResponse
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace OAuthConfigResponse {

        /** Properties of a OAuthConfigResponse. */
        interface $Properties {

            /** OAuthConfigResponse authorizeUrl */
            authorizeUrl?: (string|null);

            /** OAuthConfigResponse clientId */
            clientId?: (string|null);

            /** OAuthConfigResponse scopes */
            scopes?: (string[]|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a OAuthConfigResponse. */
        type $Shape = model.OAuthConfigResponse.$Properties;
    }

    /**
     * Properties of a OAuthLoginRequest.
     * @deprecated Use model.OAuthLoginRequest.$Properties instead.
     */
    interface IOAuthLoginRequest extends model.OAuthLoginRequest.$Properties {
    }

    /** Represents a OAuthLoginRequest. */
    class OAuthLoginRequest {

        /**
         * Constructs a new OAuthLoginRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.OAuthLoginRequest.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** OAuthLoginRequest code. */
        code: string;

        /** OAuthLoginRequest channel. */
        channel: model.OAuthLoginChannel;

        /** OAuthLoginRequest source. */
        source: model.LoginSource;

        /** OAuthLoginRequest webSource. */
        webSource: model.WebSource;

        /** OAuthLoginRequest account. */
        account: string;

        /**
         * Creates a new OAuthLoginRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OAuthLoginRequest instance
         */
        static create(properties: model.OAuthLoginRequest.$Shape): model.OAuthLoginRequest & model.OAuthLoginRequest.$Shape;
        static create(properties?: model.OAuthLoginRequest.$Properties): model.OAuthLoginRequest;

        /**
         * Encodes the specified OAuthLoginRequest message. Does not implicitly {@link model.OAuthLoginRequest.verify|verify} messages.
         * @param message OAuthLoginRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.OAuthLoginRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified OAuthLoginRequest message, length delimited. Does not implicitly {@link model.OAuthLoginRequest.verify|verify} messages.
         * @param message OAuthLoginRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.OAuthLoginRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a OAuthLoginRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.OAuthLoginRequest & model.OAuthLoginRequest.$Shape} OAuthLoginRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.OAuthLoginRequest & model.OAuthLoginRequest.$Shape;

        /**
         * Decodes a OAuthLoginRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.OAuthLoginRequest & model.OAuthLoginRequest.$Shape} OAuthLoginRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.OAuthLoginRequest & model.OAuthLoginRequest.$Shape;

        /**
         * Verifies a OAuthLoginRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a OAuthLoginRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns OAuthLoginRequest
         */
        static fromObject(object: { [k: string]: any }): model.OAuthLoginRequest;

        /**
         * Creates a plain object from a OAuthLoginRequest message. Also converts values to other types if specified.
         * @param message OAuthLoginRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.OAuthLoginRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this OAuthLoginRequest to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for OAuthLoginRequest
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace OAuthLoginRequest {

        /** Properties of a OAuthLoginRequest. */
        interface $Properties {

            /** OAuthLoginRequest code */
            code?: (string|null);

            /** OAuthLoginRequest channel */
            channel?: (model.OAuthLoginChannel|null);

            /** OAuthLoginRequest source */
            source?: (model.LoginSource|null);

            /** OAuthLoginRequest webSource */
            webSource?: (model.WebSource|null);

            /** OAuthLoginRequest account */
            account?: (string|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a OAuthLoginRequest. */
        type $Shape = model.OAuthLoginRequest.$Properties;
    }

    /**
     * Properties of a OAuthLoginResponse.
     * @deprecated Use model.OAuthLoginResponse.$Properties instead.
     */
    interface IOAuthLoginResponse extends model.OAuthLoginResponse.$Properties {
    }

    /** Represents a OAuthLoginResponse. */
    class OAuthLoginResponse {

        /**
         * Constructs a new OAuthLoginResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.OAuthLoginResponse.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** OAuthLoginResponse token. */
        token: string;

        /**
         * Creates a new OAuthLoginResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OAuthLoginResponse instance
         */
        static create(properties: model.OAuthLoginResponse.$Shape): model.OAuthLoginResponse & model.OAuthLoginResponse.$Shape;
        static create(properties?: model.OAuthLoginResponse.$Properties): model.OAuthLoginResponse;

        /**
         * Encodes the specified OAuthLoginResponse message. Does not implicitly {@link model.OAuthLoginResponse.verify|verify} messages.
         * @param message OAuthLoginResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.OAuthLoginResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified OAuthLoginResponse message, length delimited. Does not implicitly {@link model.OAuthLoginResponse.verify|verify} messages.
         * @param message OAuthLoginResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.OAuthLoginResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a OAuthLoginResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.OAuthLoginResponse & model.OAuthLoginResponse.$Shape} OAuthLoginResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.OAuthLoginResponse & model.OAuthLoginResponse.$Shape;

        /**
         * Decodes a OAuthLoginResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.OAuthLoginResponse & model.OAuthLoginResponse.$Shape} OAuthLoginResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.OAuthLoginResponse & model.OAuthLoginResponse.$Shape;

        /**
         * Verifies a OAuthLoginResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a OAuthLoginResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns OAuthLoginResponse
         */
        static fromObject(object: { [k: string]: any }): model.OAuthLoginResponse;

        /**
         * Creates a plain object from a OAuthLoginResponse message. Also converts values to other types if specified.
         * @param message OAuthLoginResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.OAuthLoginResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this OAuthLoginResponse to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for OAuthLoginResponse
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace OAuthLoginResponse {

        /** Properties of a OAuthLoginResponse. */
        interface $Properties {

            /** OAuthLoginResponse token */
            token?: (string|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a OAuthLoginResponse. */
        type $Shape = model.OAuthLoginResponse.$Properties;
    }

    /**
     * Properties of a Model.
     * @deprecated Use model.Model.$Properties instead.
     */
    interface IModel extends model.Model.$Properties {
    }

    /** Represents a Model. */
    class Model {

        /**
         * Constructs a new Model.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.Model.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Model id. */
        id: (number|Long);

        /** Model createdAt. */
        createdAt?: (model.Timestamp.$Properties|null);

        /** Model updatedAt. */
        updatedAt?: (model.Timestamp.$Properties|null);

        /** Model deletedAt. */
        deletedAt?: (model.Timestamp.$Properties|null);

        /**
         * Creates a new Model instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Model instance
         */
        static create(properties: model.Model.$Shape): model.Model & model.Model.$Shape;
        static create(properties?: model.Model.$Properties): model.Model;

        /**
         * Encodes the specified Model message. Does not implicitly {@link model.Model.verify|verify} messages.
         * @param message Model message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.Model.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Model message, length delimited. Does not implicitly {@link model.Model.verify|verify} messages.
         * @param message Model message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.Model.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Model message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.Model & model.Model.$Shape} Model
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.Model & model.Model.$Shape;

        /**
         * Decodes a Model message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.Model & model.Model.$Shape} Model
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.Model & model.Model.$Shape;

        /**
         * Verifies a Model message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Model message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Model
         */
        static fromObject(object: { [k: string]: any }): model.Model;

        /**
         * Creates a plain object from a Model message. Also converts values to other types if specified.
         * @param message Model
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.Model, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Model to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Model
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Model {

        /** Properties of a Model. */
        interface $Properties {

            /** Model id */
            id?: (number|Long|null);

            /** Model createdAt */
            createdAt?: (model.Timestamp.$Properties|null);

            /** Model updatedAt */
            updatedAt?: (model.Timestamp.$Properties|null);

            /** Model deletedAt */
            deletedAt?: (model.Timestamp.$Properties|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Model. */
        type $Shape = model.Model.$Properties;
    }

    /**
     * Properties of an Identity.
     * @deprecated Use model.Identity.$Properties instead.
     */
    interface IIdentity extends model.Identity.$Properties {
    }

    /** Represents an Identity. */
    class Identity {

        /**
         * Constructs a new Identity.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.Identity.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Identity model. */
        model?: (model.Model.$Properties|null);

        /** Identity userId. */
        userId: (number|Long);

        /** Identity code. */
        code: string;

        /** Identity status. */
        status: model.IdentityStatus;

        /** Identity type. */
        type: model.IdentityType;

        /** Identity isActive. */
        isActive: boolean;

        /** Identity remark. */
        remark: string;

        /** Identity isSpecial. */
        isSpecial: boolean;

        /**
         * Creates a new Identity instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Identity instance
         */
        static create(properties: model.Identity.$Shape): model.Identity & model.Identity.$Shape;
        static create(properties?: model.Identity.$Properties): model.Identity;

        /**
         * Encodes the specified Identity message. Does not implicitly {@link model.Identity.verify|verify} messages.
         * @param message Identity message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.Identity.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Identity message, length delimited. Does not implicitly {@link model.Identity.verify|verify} messages.
         * @param message Identity message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.Identity.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an Identity message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.Identity & model.Identity.$Shape} Identity
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.Identity & model.Identity.$Shape;

        /**
         * Decodes an Identity message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.Identity & model.Identity.$Shape} Identity
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.Identity & model.Identity.$Shape;

        /**
         * Verifies an Identity message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an Identity message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Identity
         */
        static fromObject(object: { [k: string]: any }): model.Identity;

        /**
         * Creates a plain object from an Identity message. Also converts values to other types if specified.
         * @param message Identity
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.Identity, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Identity to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Identity
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Identity {

        /** Properties of an Identity. */
        interface $Properties {

            /** Identity model */
            model?: (model.Model.$Properties|null);

            /** Identity userId */
            userId?: (number|Long|null);

            /** Identity code */
            code?: (string|null);

            /** Identity status */
            status?: (model.IdentityStatus|null);

            /** Identity type */
            type?: (model.IdentityType|null);

            /** Identity isActive */
            isActive?: (boolean|null);

            /** Identity remark */
            remark?: (string|null);

            /** Identity isSpecial */
            isSpecial?: (boolean|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of an Identity. */
        type $Shape = model.Identity.$Properties;
    }

    /**
     * Properties of a Category.
     * @deprecated Use model.Category.$Properties instead.
     */
    interface ICategory extends model.Category.$Properties {
    }

    /** Represents a Category. */
    class Category {

        /**
         * Constructs a new Category.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.Category.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Category model. */
        model?: (model.Model.$Properties|null);

        /** Category name. */
        name: string;

        /** Category rank. */
        rank: number;

        /** Category openTime. */
        openTime?: (model.Int32Value.$Properties|null);

        /** Category closeTime. */
        closeTime?: (model.Int32Value.$Properties|null);

        /** Category isAlice. */
        isAlice?: (model.BoolValue.$Properties|null);

        /** Category hideInTimeline. */
        hideInTimeline?: (model.BoolValue.$Properties|null);

        /** Category disableHate. */
        disableHate?: (model.BoolValue.$Properties|null);

        /**
         * Creates a new Category instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Category instance
         */
        static create(properties: model.Category.$Shape): model.Category & model.Category.$Shape;
        static create(properties?: model.Category.$Properties): model.Category;

        /**
         * Encodes the specified Category message. Does not implicitly {@link model.Category.verify|verify} messages.
         * @param message Category message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.Category.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Category message, length delimited. Does not implicitly {@link model.Category.verify|verify} messages.
         * @param message Category message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.Category.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Category message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.Category & model.Category.$Shape} Category
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.Category & model.Category.$Shape;

        /**
         * Decodes a Category message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.Category & model.Category.$Shape} Category
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.Category & model.Category.$Shape;

        /**
         * Verifies a Category message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Category message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Category
         */
        static fromObject(object: { [k: string]: any }): model.Category;

        /**
         * Creates a plain object from a Category message. Also converts values to other types if specified.
         * @param message Category
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.Category, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Category to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Category
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Category {

        /** Properties of a Category. */
        interface $Properties {

            /** Category model */
            model?: (model.Model.$Properties|null);

            /** Category name */
            name?: (string|null);

            /** Category rank */
            rank?: (number|null);

            /** Category openTime */
            openTime?: (model.Int32Value.$Properties|null);

            /** Category closeTime */
            closeTime?: (model.Int32Value.$Properties|null);

            /** Category isAlice */
            isAlice?: (model.BoolValue.$Properties|null);

            /** Category hideInTimeline */
            hideInTimeline?: (model.BoolValue.$Properties|null);

            /** Category disableHate */
            disableHate?: (model.BoolValue.$Properties|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Category. */
        type $Shape = model.Category.$Properties;
    }

    /**
     * Properties of a Tag.
     * @deprecated Use model.Tag.$Properties instead.
     */
    interface ITag extends model.Tag.$Properties {
    }

    /** Represents a Tag. */
    class Tag {

        /**
         * Constructs a new Tag.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.Tag.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Tag model. */
        model?: (model.Model.$Properties|null);

        /** Tag name. */
        name: string;

        /** Tag color. */
        color: (number|Long);

        /** Tag hide. */
        hide?: (model.BoolValue.$Properties|null);

        /** Tag browsable. */
        browsable?: (model.BoolValue.$Properties|null);

        /**
         * Creates a new Tag instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Tag instance
         */
        static create(properties: model.Tag.$Shape): model.Tag & model.Tag.$Shape;
        static create(properties?: model.Tag.$Properties): model.Tag;

        /**
         * Encodes the specified Tag message. Does not implicitly {@link model.Tag.verify|verify} messages.
         * @param message Tag message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.Tag.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Tag message, length delimited. Does not implicitly {@link model.Tag.verify|verify} messages.
         * @param message Tag message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.Tag.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Tag message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.Tag & model.Tag.$Shape} Tag
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.Tag & model.Tag.$Shape;

        /**
         * Decodes a Tag message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.Tag & model.Tag.$Shape} Tag
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.Tag & model.Tag.$Shape;

        /**
         * Verifies a Tag message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Tag message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Tag
         */
        static fromObject(object: { [k: string]: any }): model.Tag;

        /**
         * Creates a plain object from a Tag message. Also converts values to other types if specified.
         * @param message Tag
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.Tag, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Tag to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Tag
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Tag {

        /** Properties of a Tag. */
        interface $Properties {

            /** Tag model */
            model?: (model.Model.$Properties|null);

            /** Tag name */
            name?: (string|null);

            /** Tag color */
            color?: (number|Long|null);

            /** Tag hide */
            hide?: (model.BoolValue.$Properties|null);

            /** Tag browsable */
            browsable?: (model.BoolValue.$Properties|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Tag. */
        type $Shape = model.Tag.$Properties;
    }

    /**
     * Properties of a Thread.
     * @deprecated Use model.Thread.$Properties instead.
     */
    interface IThread extends model.Thread.$Properties {
    }

    /** Represents a Thread. */
    class Thread {

        /**
         * Constructs a new Thread.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.Thread.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Thread model. */
        model?: (model.Model.$Properties|null);

        /** Thread title. */
        title: string;

        /** Thread categoryId. */
        categoryId: (number|Long);

        /** Thread category. */
        category?: (model.Category.$Properties|null);

        /** Thread tags. */
        tags: model.Tag.$Properties[];

        /** Thread identityCode. */
        identityCode: string;

        /** Thread content. */
        content: string;

        /** Thread viewCount. */
        viewCount: (number|Long);

        /** Thread likeCount. */
        likeCount: (number|Long);

        /** Thread hateCount. */
        hateCount: (number|Long);

        /** Thread replyCount. */
        replyCount: (number|Long);

        /** Thread isTop. */
        isTop: boolean;

        /** Thread isFav. */
        isFav: boolean;

        /** Thread isLike. */
        isLike: boolean;

        /** Thread isHate. */
        isHate: boolean;

        /** Thread status. */
        status: model.ThreadStatus;

        /** Thread lastReplyAt. */
        lastReplyAt: (number|Long);

        /** Thread identity. */
        identity?: (model.Identity.$Properties|null);

        /** Thread isSage. */
        isSage: boolean;

        /** Thread isReadOnly. */
        isReadOnly: boolean;

        /** Thread hideInTimeline. */
        hideInTimeline: boolean;

        /** Thread isAlice. */
        isAlice?: (model.BoolValue.$Properties|null);

        /** Thread lastRead. */
        lastRead?: (model.UInt64Value.$Properties|null);

        /** Thread hasRead. */
        hasRead: boolean;

        /** Thread appreciationCount. */
        appreciationCount: (number|Long);

        /** Thread isAppreciated. */
        isAppreciated: boolean;

        /** Thread canDelete. */
        canDelete: boolean;

        /** Thread hasPopular. */
        hasPopular: boolean;

        /** Thread remark. */
        remark: string;

        /** Thread preview. */
        preview: string;

        /** Thread disableHate. */
        disableHate?: (model.BoolValue.$Properties|null);

        /** Thread hideReason. */
        hideReason: string;

        /**
         * Creates a new Thread instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Thread instance
         */
        static create(properties: model.Thread.$Shape): model.Thread & model.Thread.$Shape;
        static create(properties?: model.Thread.$Properties): model.Thread;

        /**
         * Encodes the specified Thread message. Does not implicitly {@link model.Thread.verify|verify} messages.
         * @param message Thread message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.Thread.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Thread message, length delimited. Does not implicitly {@link model.Thread.verify|verify} messages.
         * @param message Thread message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.Thread.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Thread message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.Thread & model.Thread.$Shape} Thread
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.Thread & model.Thread.$Shape;

        /**
         * Decodes a Thread message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.Thread & model.Thread.$Shape} Thread
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.Thread & model.Thread.$Shape;

        /**
         * Verifies a Thread message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Thread message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Thread
         */
        static fromObject(object: { [k: string]: any }): model.Thread;

        /**
         * Creates a plain object from a Thread message. Also converts values to other types if specified.
         * @param message Thread
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.Thread, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Thread to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Thread
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Thread {

        /** Properties of a Thread. */
        interface $Properties {

            /** Thread model */
            model?: (model.Model.$Properties|null);

            /** Thread title */
            title?: (string|null);

            /** Thread categoryId */
            categoryId?: (number|Long|null);

            /** Thread category */
            category?: (model.Category.$Properties|null);

            /** Thread tags */
            tags?: (model.Tag.$Properties[]|null);

            /** Thread identityCode */
            identityCode?: (string|null);

            /** Thread content */
            content?: (string|null);

            /** Thread viewCount */
            viewCount?: (number|Long|null);

            /** Thread likeCount */
            likeCount?: (number|Long|null);

            /** Thread hateCount */
            hateCount?: (number|Long|null);

            /** Thread replyCount */
            replyCount?: (number|Long|null);

            /** Thread isTop */
            isTop?: (boolean|null);

            /** Thread isFav */
            isFav?: (boolean|null);

            /** Thread isLike */
            isLike?: (boolean|null);

            /** Thread isHate */
            isHate?: (boolean|null);

            /** Thread status */
            status?: (model.ThreadStatus|null);

            /** Thread lastReplyAt */
            lastReplyAt?: (number|Long|null);

            /** Thread identity */
            identity?: (model.Identity.$Properties|null);

            /** Thread isSage */
            isSage?: (boolean|null);

            /** Thread isReadOnly */
            isReadOnly?: (boolean|null);

            /** Thread hideInTimeline */
            hideInTimeline?: (boolean|null);

            /** Thread isAlice */
            isAlice?: (model.BoolValue.$Properties|null);

            /** Thread lastRead */
            lastRead?: (model.UInt64Value.$Properties|null);

            /** Thread hasRead */
            hasRead?: (boolean|null);

            /** Thread appreciationCount */
            appreciationCount?: (number|Long|null);

            /** Thread isAppreciated */
            isAppreciated?: (boolean|null);

            /** Thread canDelete */
            canDelete?: (boolean|null);

            /** Thread hasPopular */
            hasPopular?: (boolean|null);

            /** Thread remark */
            remark?: (string|null);

            /** Thread preview */
            preview?: (string|null);

            /** Thread disableHate */
            disableHate?: (model.BoolValue.$Properties|null);

            /** Thread hideReason */
            hideReason?: (string|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Thread. */
        type $Shape = model.Thread.$Properties;
    }

    /**
     * Properties of a Post.
     * @deprecated Use model.Post.$Properties instead.
     */
    interface IPost extends model.Post.$Properties {
    }

    /** Represents a Post. */
    class Post {

        /**
         * Constructs a new Post.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.Post.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Post model. */
        model?: (model.Model.$Properties|null);

        /** Post threadId. */
        threadId: (number|Long);

        /** Post floor. */
        floor: (number|Long);

        /** Post identityCode. */
        identityCode: string;

        /** Post content. */
        content: string;

        /** Post likeCount. */
        likeCount: (number|Long);

        /** Post hateCount. */
        hateCount: (number|Long);

        /** Post status. */
        status: model.PostStatus;

        /** Post replyToPostId. */
        replyToPostId?: (model.UInt64Value.$Properties|null);

        /** Post replyToIdentityCode. */
        replyToIdentityCode?: (model.StringValue.$Properties|null);

        /** Post replyToFloor. */
        replyToFloor?: (model.UInt64Value.$Properties|null);

        /** Post isLike. */
        isLike: boolean;

        /** Post isHate. */
        isHate: boolean;

        /** Post identity. */
        identity?: (model.Identity.$Properties|null);

        /** Post replyToPost. */
        replyToPost?: (model.Post.$Properties|null);

        /** Post thread. */
        thread?: (model.Thread.$Properties|null);

        /** Post hideIdentity. */
        hideIdentity?: (model.BoolValue.$Properties|null);

        /** Post userThreadIdentityId. */
        userThreadIdentityId?: (model.UInt64Value.$Properties|null);

        /** Post userThreadIdentity. */
        userThreadIdentity?: (model.UserThreadIdentity.$Properties|null);

        /** Post appreciationCount. */
        appreciationCount: (number|Long);

        /** Post isAppreciated. */
        isAppreciated: boolean;

        /** Post canDelete. */
        canDelete: boolean;

        /** Post remark. */
        remark: string;

        /** Post hideReason. */
        hideReason: string;

        /** Post preview. */
        preview: string;

        /** Post disableHate. */
        disableHate?: (model.BoolValue.$Properties|null);

        /**
         * Creates a new Post instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Post instance
         */
        static create(properties: model.Post.$Shape): model.Post & model.Post.$Shape;
        static create(properties?: model.Post.$Properties): model.Post;

        /**
         * Encodes the specified Post message. Does not implicitly {@link model.Post.verify|verify} messages.
         * @param message Post message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.Post.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Post message, length delimited. Does not implicitly {@link model.Post.verify|verify} messages.
         * @param message Post message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.Post.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Post message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.Post & model.Post.$Shape} Post
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.Post & model.Post.$Shape;

        /**
         * Decodes a Post message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.Post & model.Post.$Shape} Post
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.Post & model.Post.$Shape;

        /**
         * Verifies a Post message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Post message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Post
         */
        static fromObject(object: { [k: string]: any }): model.Post;

        /**
         * Creates a plain object from a Post message. Also converts values to other types if specified.
         * @param message Post
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.Post, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Post to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Post
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Post {

        /** Properties of a Post. */
        interface $Properties {

            /** Post model */
            model?: (model.Model.$Properties|null);

            /** Post threadId */
            threadId?: (number|Long|null);

            /** Post floor */
            floor?: (number|Long|null);

            /** Post identityCode */
            identityCode?: (string|null);

            /** Post content */
            content?: (string|null);

            /** Post likeCount */
            likeCount?: (number|Long|null);

            /** Post hateCount */
            hateCount?: (number|Long|null);

            /** Post status */
            status?: (model.PostStatus|null);

            /** Post replyToPostId */
            replyToPostId?: (model.UInt64Value.$Properties|null);

            /** Post replyToIdentityCode */
            replyToIdentityCode?: (model.StringValue.$Properties|null);

            /** Post replyToFloor */
            replyToFloor?: (model.UInt64Value.$Properties|null);

            /** Post isLike */
            isLike?: (boolean|null);

            /** Post isHate */
            isHate?: (boolean|null);

            /** Post identity */
            identity?: (model.Identity.$Properties|null);

            /** Post replyToPost */
            replyToPost?: (model.Post.$Properties|null);

            /** Post thread */
            thread?: (model.Thread.$Properties|null);

            /** Post hideIdentity */
            hideIdentity?: (model.BoolValue.$Properties|null);

            /** Post userThreadIdentityId */
            userThreadIdentityId?: (model.UInt64Value.$Properties|null);

            /** Post userThreadIdentity */
            userThreadIdentity?: (model.UserThreadIdentity.$Properties|null);

            /** Post appreciationCount */
            appreciationCount?: (number|Long|null);

            /** Post isAppreciated */
            isAppreciated?: (boolean|null);

            /** Post canDelete */
            canDelete?: (boolean|null);

            /** Post remark */
            remark?: (string|null);

            /** Post hideReason */
            hideReason?: (string|null);

            /** Post preview */
            preview?: (string|null);

            /** Post disableHate */
            disableHate?: (model.BoolValue.$Properties|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Post. */
        type $Shape = model.Post.$Properties;
    }

    /**
     * Properties of a UserThreadIdentity.
     * @deprecated Use model.UserThreadIdentity.$Properties instead.
     */
    interface IUserThreadIdentity extends model.UserThreadIdentity.$Properties {
    }

    /** Represents a UserThreadIdentity. */
    class UserThreadIdentity {

        /**
         * Constructs a new UserThreadIdentity.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.UserThreadIdentity.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** UserThreadIdentity model. */
        model?: (model.Model.$Properties|null);

        /** UserThreadIdentity threadId. */
        threadId: (number|Long);

        /** UserThreadIdentity userId. */
        userId: (number|Long);

        /** UserThreadIdentity index. */
        index: (number|Long);

        /** UserThreadIdentity thread. */
        thread?: (model.Thread.$Properties|null);

        /** UserThreadIdentity user. */
        user?: (model.User.$Properties|null);

        /** UserThreadIdentity aliceCode. */
        aliceCode: string;

        /**
         * Creates a new UserThreadIdentity instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserThreadIdentity instance
         */
        static create(properties: model.UserThreadIdentity.$Shape): model.UserThreadIdentity & model.UserThreadIdentity.$Shape;
        static create(properties?: model.UserThreadIdentity.$Properties): model.UserThreadIdentity;

        /**
         * Encodes the specified UserThreadIdentity message. Does not implicitly {@link model.UserThreadIdentity.verify|verify} messages.
         * @param message UserThreadIdentity message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.UserThreadIdentity.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified UserThreadIdentity message, length delimited. Does not implicitly {@link model.UserThreadIdentity.verify|verify} messages.
         * @param message UserThreadIdentity message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.UserThreadIdentity.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserThreadIdentity message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.UserThreadIdentity & model.UserThreadIdentity.$Shape} UserThreadIdentity
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.UserThreadIdentity & model.UserThreadIdentity.$Shape;

        /**
         * Decodes a UserThreadIdentity message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.UserThreadIdentity & model.UserThreadIdentity.$Shape} UserThreadIdentity
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.UserThreadIdentity & model.UserThreadIdentity.$Shape;

        /**
         * Verifies a UserThreadIdentity message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a UserThreadIdentity message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns UserThreadIdentity
         */
        static fromObject(object: { [k: string]: any }): model.UserThreadIdentity;

        /**
         * Creates a plain object from a UserThreadIdentity message. Also converts values to other types if specified.
         * @param message UserThreadIdentity
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.UserThreadIdentity, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this UserThreadIdentity to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for UserThreadIdentity
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace UserThreadIdentity {

        /** Properties of a UserThreadIdentity. */
        interface $Properties {

            /** UserThreadIdentity model */
            model?: (model.Model.$Properties|null);

            /** UserThreadIdentity threadId */
            threadId?: (number|Long|null);

            /** UserThreadIdentity userId */
            userId?: (number|Long|null);

            /** UserThreadIdentity index */
            index?: (number|Long|null);

            /** UserThreadIdentity thread */
            thread?: (model.Thread.$Properties|null);

            /** UserThreadIdentity user */
            user?: (model.User.$Properties|null);

            /** UserThreadIdentity aliceCode */
            aliceCode?: (string|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a UserThreadIdentity. */
        type $Shape = model.UserThreadIdentity.$Properties;
    }

    /**
     * Properties of a Setting.
     * @deprecated Use model.Setting.$Properties instead.
     */
    interface ISetting extends model.Setting.$Properties {
    }

    /** Represents a Setting. */
    class Setting {

        /**
         * Constructs a new Setting.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.Setting.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Setting model. */
        model?: (model.Model.$Properties|null);

        /** Setting userId. */
        userId: (number|Long);

        /** Setting filteredWords. */
        filteredWords: string;

        /** Setting filteredTagIds. */
        filteredTagIds: string;

        /** Setting inactiveRead. */
        inactiveRead?: (model.BoolValue.$Properties|null);

        /** Setting hideBadPosts. */
        hideBadPosts?: (model.BoolValue.$Properties|null);

        /** Setting hideBadThreads. */
        hideBadThreads?: (model.BoolValue.$Properties|null);

        /** Setting enablePushNotifications. */
        enablePushNotifications?: (model.BoolValue.$Properties|null);

        /** Setting enableUtilities. */
        enableUtilities?: (model.BoolValue.$Properties|null);

        /** Setting filteredCategoryIds. */
        filteredCategoryIds: string;

        /**
         * Creates a new Setting instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Setting instance
         */
        static create(properties: model.Setting.$Shape): model.Setting & model.Setting.$Shape;
        static create(properties?: model.Setting.$Properties): model.Setting;

        /**
         * Encodes the specified Setting message. Does not implicitly {@link model.Setting.verify|verify} messages.
         * @param message Setting message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.Setting.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Setting message, length delimited. Does not implicitly {@link model.Setting.verify|verify} messages.
         * @param message Setting message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.Setting.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Setting message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.Setting & model.Setting.$Shape} Setting
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.Setting & model.Setting.$Shape;

        /**
         * Decodes a Setting message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.Setting & model.Setting.$Shape} Setting
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.Setting & model.Setting.$Shape;

        /**
         * Verifies a Setting message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Setting message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Setting
         */
        static fromObject(object: { [k: string]: any }): model.Setting;

        /**
         * Creates a plain object from a Setting message. Also converts values to other types if specified.
         * @param message Setting
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.Setting, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Setting to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Setting
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Setting {

        /** Properties of a Setting. */
        interface $Properties {

            /** Setting model */
            model?: (model.Model.$Properties|null);

            /** Setting userId */
            userId?: (number|Long|null);

            /** Setting filteredWords */
            filteredWords?: (string|null);

            /** Setting filteredTagIds */
            filteredTagIds?: (string|null);

            /** Setting inactiveRead */
            inactiveRead?: (model.BoolValue.$Properties|null);

            /** Setting hideBadPosts */
            hideBadPosts?: (model.BoolValue.$Properties|null);

            /** Setting hideBadThreads */
            hideBadThreads?: (model.BoolValue.$Properties|null);

            /** Setting enablePushNotifications */
            enablePushNotifications?: (model.BoolValue.$Properties|null);

            /** Setting enableUtilities */
            enableUtilities?: (model.BoolValue.$Properties|null);

            /** Setting filteredCategoryIds */
            filteredCategoryIds?: (string|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Setting. */
        type $Shape = model.Setting.$Properties;
    }

    /**
     * Properties of a UserFish.
     * @deprecated Use model.UserFish.$Properties instead.
     */
    interface IUserFish extends model.UserFish.$Properties {
    }

    /** Represents a UserFish. */
    class UserFish {

        /**
         * Constructs a new UserFish.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.UserFish.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** UserFish model. */
        model?: (model.Model.$Properties|null);

        /** UserFish userId. */
        userId: (number|Long);

        /** UserFish fishCount. */
        fishCount: number;

        /**
         * Creates a new UserFish instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserFish instance
         */
        static create(properties: model.UserFish.$Shape): model.UserFish & model.UserFish.$Shape;
        static create(properties?: model.UserFish.$Properties): model.UserFish;

        /**
         * Encodes the specified UserFish message. Does not implicitly {@link model.UserFish.verify|verify} messages.
         * @param message UserFish message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.UserFish.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified UserFish message, length delimited. Does not implicitly {@link model.UserFish.verify|verify} messages.
         * @param message UserFish message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.UserFish.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserFish message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.UserFish & model.UserFish.$Shape} UserFish
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.UserFish & model.UserFish.$Shape;

        /**
         * Decodes a UserFish message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.UserFish & model.UserFish.$Shape} UserFish
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.UserFish & model.UserFish.$Shape;

        /**
         * Verifies a UserFish message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a UserFish message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns UserFish
         */
        static fromObject(object: { [k: string]: any }): model.UserFish;

        /**
         * Creates a plain object from a UserFish message. Also converts values to other types if specified.
         * @param message UserFish
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.UserFish, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this UserFish to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for UserFish
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace UserFish {

        /** Properties of a UserFish. */
        interface $Properties {

            /** UserFish model */
            model?: (model.Model.$Properties|null);

            /** UserFish userId */
            userId?: (number|Long|null);

            /** UserFish fishCount */
            fishCount?: (number|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a UserFish. */
        type $Shape = model.UserFish.$Properties;
    }

    /**
     * Properties of a FishResponse.
     * @deprecated Use model.FishResponse.$Properties instead.
     */
    interface IFishResponse extends model.FishResponse.$Properties {
    }

    /** Represents a FishResponse. */
    class FishResponse {

        /**
         * Constructs a new FishResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.FishResponse.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** FishResponse fishCount. */
        fishCount: number;

        /**
         * Creates a new FishResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FishResponse instance
         */
        static create(properties: model.FishResponse.$Shape): model.FishResponse & model.FishResponse.$Shape;
        static create(properties?: model.FishResponse.$Properties): model.FishResponse;

        /**
         * Encodes the specified FishResponse message. Does not implicitly {@link model.FishResponse.verify|verify} messages.
         * @param message FishResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.FishResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified FishResponse message, length delimited. Does not implicitly {@link model.FishResponse.verify|verify} messages.
         * @param message FishResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.FishResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FishResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.FishResponse & model.FishResponse.$Shape} FishResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.FishResponse & model.FishResponse.$Shape;

        /**
         * Decodes a FishResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.FishResponse & model.FishResponse.$Shape} FishResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.FishResponse & model.FishResponse.$Shape;

        /**
         * Verifies a FishResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a FishResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns FishResponse
         */
        static fromObject(object: { [k: string]: any }): model.FishResponse;

        /**
         * Creates a plain object from a FishResponse message. Also converts values to other types if specified.
         * @param message FishResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.FishResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this FishResponse to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for FishResponse
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace FishResponse {

        /** Properties of a FishResponse. */
        interface $Properties {

            /** FishResponse fishCount */
            fishCount?: (number|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a FishResponse. */
        type $Shape = model.FishResponse.$Properties;
    }

    /**
     * Properties of a UserStat.
     * @deprecated Use model.UserStat.$Properties instead.
     */
    interface IUserStat extends model.UserStat.$Properties {
    }

    /** Represents a UserStat. */
    class UserStat {

        /**
         * Constructs a new UserStat.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.UserStat.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** UserStat userId. */
        userId: (number|Long);

        /** UserStat likedCount. */
        likedCount: (number|Long);

        /** UserStat threadCount. */
        threadCount: (number|Long);

        /** UserStat appreciationCount. */
        appreciationCount: (number|Long);

        /**
         * Creates a new UserStat instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserStat instance
         */
        static create(properties: model.UserStat.$Shape): model.UserStat & model.UserStat.$Shape;
        static create(properties?: model.UserStat.$Properties): model.UserStat;

        /**
         * Encodes the specified UserStat message. Does not implicitly {@link model.UserStat.verify|verify} messages.
         * @param message UserStat message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.UserStat.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified UserStat message, length delimited. Does not implicitly {@link model.UserStat.verify|verify} messages.
         * @param message UserStat message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.UserStat.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserStat message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.UserStat & model.UserStat.$Shape} UserStat
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.UserStat & model.UserStat.$Shape;

        /**
         * Decodes a UserStat message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.UserStat & model.UserStat.$Shape} UserStat
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.UserStat & model.UserStat.$Shape;

        /**
         * Verifies a UserStat message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a UserStat message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns UserStat
         */
        static fromObject(object: { [k: string]: any }): model.UserStat;

        /**
         * Creates a plain object from a UserStat message. Also converts values to other types if specified.
         * @param message UserStat
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.UserStat, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this UserStat to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for UserStat
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace UserStat {

        /** Properties of a UserStat. */
        interface $Properties {

            /** UserStat userId */
            userId?: (number|Long|null);

            /** UserStat likedCount */
            likedCount?: (number|Long|null);

            /** UserStat threadCount */
            threadCount?: (number|Long|null);

            /** UserStat appreciationCount */
            appreciationCount?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a UserStat. */
        type $Shape = model.UserStat.$Properties;
    }

    /**
     * Properties of a UserStatsResponse.
     * @deprecated Use model.UserStatsResponse.$Properties instead.
     */
    interface IUserStatsResponse extends model.UserStatsResponse.$Properties {
    }

    /** Represents a UserStatsResponse. */
    class UserStatsResponse {

        /**
         * Constructs a new UserStatsResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.UserStatsResponse.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** UserStatsResponse threadCount. */
        threadCount: (number|Long);

        /** UserStatsResponse postCount. */
        postCount: (number|Long);

        /** UserStatsResponse gotLikeCount. */
        gotLikeCount: (number|Long);

        /** UserStatsResponse gotHateCount. */
        gotHateCount: (number|Long);

        /** UserStatsResponse sentLikeCount. */
        sentLikeCount: (number|Long);

        /** UserStatsResponse sentHateCount. */
        sentHateCount: (number|Long);

        /**
         * Creates a new UserStatsResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserStatsResponse instance
         */
        static create(properties: model.UserStatsResponse.$Shape): model.UserStatsResponse & model.UserStatsResponse.$Shape;
        static create(properties?: model.UserStatsResponse.$Properties): model.UserStatsResponse;

        /**
         * Encodes the specified UserStatsResponse message. Does not implicitly {@link model.UserStatsResponse.verify|verify} messages.
         * @param message UserStatsResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.UserStatsResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified UserStatsResponse message, length delimited. Does not implicitly {@link model.UserStatsResponse.verify|verify} messages.
         * @param message UserStatsResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.UserStatsResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserStatsResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.UserStatsResponse & model.UserStatsResponse.$Shape} UserStatsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.UserStatsResponse & model.UserStatsResponse.$Shape;

        /**
         * Decodes a UserStatsResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.UserStatsResponse & model.UserStatsResponse.$Shape} UserStatsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.UserStatsResponse & model.UserStatsResponse.$Shape;

        /**
         * Verifies a UserStatsResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a UserStatsResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns UserStatsResponse
         */
        static fromObject(object: { [k: string]: any }): model.UserStatsResponse;

        /**
         * Creates a plain object from a UserStatsResponse message. Also converts values to other types if specified.
         * @param message UserStatsResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.UserStatsResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this UserStatsResponse to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for UserStatsResponse
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace UserStatsResponse {

        /** Properties of a UserStatsResponse. */
        interface $Properties {

            /** UserStatsResponse threadCount */
            threadCount?: (number|Long|null);

            /** UserStatsResponse postCount */
            postCount?: (number|Long|null);

            /** UserStatsResponse gotLikeCount */
            gotLikeCount?: (number|Long|null);

            /** UserStatsResponse gotHateCount */
            gotHateCount?: (number|Long|null);

            /** UserStatsResponse sentLikeCount */
            sentLikeCount?: (number|Long|null);

            /** UserStatsResponse sentHateCount */
            sentHateCount?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a UserStatsResponse. */
        type $Shape = model.UserStatsResponse.$Properties;
    }

    /**
     * Properties of a User.
     * @deprecated Use model.User.$Properties instead.
     */
    interface IUser extends model.User.$Properties {
    }

    /** Represents a User. */
    class User {

        /**
         * Constructs a new User.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.User.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** User model. */
        model?: (model.Model.$Properties|null);

        /** User account. */
        account: string;

        /** User identities. */
        identities: model.Identity.$Properties[];

        /** User status. */
        status: model.UserStatus;

        /** User role. */
        role: model.UserRole;

        /** User setting. */
        setting?: (model.Setting.$Properties|null);

        /** User fish. */
        fish?: (model.UserFish.$Properties|null);

        /** User stat. */
        stat?: (model.UserStat.$Properties|null);

        /**
         * Creates a new User instance using the specified properties.
         * @param [properties] Properties to set
         * @returns User instance
         */
        static create(properties: model.User.$Shape): model.User & model.User.$Shape;
        static create(properties?: model.User.$Properties): model.User;

        /**
         * Encodes the specified User message. Does not implicitly {@link model.User.verify|verify} messages.
         * @param message User message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.User.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified User message, length delimited. Does not implicitly {@link model.User.verify|verify} messages.
         * @param message User message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.User.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a User message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.User & model.User.$Shape} User
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.User & model.User.$Shape;

        /**
         * Decodes a User message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.User & model.User.$Shape} User
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.User & model.User.$Shape;

        /**
         * Verifies a User message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a User message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns User
         */
        static fromObject(object: { [k: string]: any }): model.User;

        /**
         * Creates a plain object from a User message. Also converts values to other types if specified.
         * @param message User
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.User, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this User to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for User
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace User {

        /** Properties of a User. */
        interface $Properties {

            /** User model */
            model?: (model.Model.$Properties|null);

            /** User account */
            account?: (string|null);

            /** User identities */
            identities?: (model.Identity.$Properties[]|null);

            /** User status */
            status?: (model.UserStatus|null);

            /** User role */
            role?: (model.UserRole|null);

            /** User setting */
            setting?: (model.Setting.$Properties|null);

            /** User fish */
            fish?: (model.UserFish.$Properties|null);

            /** User stat */
            stat?: (model.UserStat.$Properties|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a User. */
        type $Shape = model.User.$Properties;
    }

    /**
     * Properties of a SiteConfig.
     * @deprecated Use model.SiteConfig.$Properties instead.
     */
    interface ISiteConfig extends model.SiteConfig.$Properties {
    }

    /** Represents a SiteConfig. */
    class SiteConfig {

        /**
         * Constructs a new SiteConfig.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.SiteConfig.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** SiteConfig model. */
        model?: (model.Model.$Properties|null);

        /** SiteConfig userBgUrl. */
        userBgUrl: string;

        /**
         * Creates a new SiteConfig instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SiteConfig instance
         */
        static create(properties: model.SiteConfig.$Shape): model.SiteConfig & model.SiteConfig.$Shape;
        static create(properties?: model.SiteConfig.$Properties): model.SiteConfig;

        /**
         * Encodes the specified SiteConfig message. Does not implicitly {@link model.SiteConfig.verify|verify} messages.
         * @param message SiteConfig message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.SiteConfig.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SiteConfig message, length delimited. Does not implicitly {@link model.SiteConfig.verify|verify} messages.
         * @param message SiteConfig message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.SiteConfig.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SiteConfig message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.SiteConfig & model.SiteConfig.$Shape} SiteConfig
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.SiteConfig & model.SiteConfig.$Shape;

        /**
         * Decodes a SiteConfig message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.SiteConfig & model.SiteConfig.$Shape} SiteConfig
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.SiteConfig & model.SiteConfig.$Shape;

        /**
         * Verifies a SiteConfig message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SiteConfig message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SiteConfig
         */
        static fromObject(object: { [k: string]: any }): model.SiteConfig;

        /**
         * Creates a plain object from a SiteConfig message. Also converts values to other types if specified.
         * @param message SiteConfig
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.SiteConfig, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SiteConfig to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for SiteConfig
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace SiteConfig {

        /** Properties of a SiteConfig. */
        interface $Properties {

            /** SiteConfig model */
            model?: (model.Model.$Properties|null);

            /** SiteConfig userBgUrl */
            userBgUrl?: (string|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a SiteConfig. */
        type $Shape = model.SiteConfig.$Properties;
    }

    /**
     * Properties of a ThreadsQueryRequest.
     * @deprecated Use model.ThreadsQueryRequest.$Properties instead.
     */
    interface IThreadsQueryRequest extends model.ThreadsQueryRequest.$Properties {
    }

    /** Represents a ThreadsQueryRequest. */
    class ThreadsQueryRequest {

        /**
         * Constructs a new ThreadsQueryRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.ThreadsQueryRequest.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** ThreadsQueryRequest last. */
        last: (number|Long);

        /** ThreadsQueryRequest size. */
        size: number;

        /** ThreadsQueryRequest sort. */
        sort: model.Sort;

        /** ThreadsQueryRequest categoryId. */
        categoryId: (number|Long);

        /** ThreadsQueryRequest tagIds. */
        tagIds: (number|Long)[];

        /**
         * Creates a new ThreadsQueryRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ThreadsQueryRequest instance
         */
        static create(properties: model.ThreadsQueryRequest.$Shape): model.ThreadsQueryRequest & model.ThreadsQueryRequest.$Shape;
        static create(properties?: model.ThreadsQueryRequest.$Properties): model.ThreadsQueryRequest;

        /**
         * Encodes the specified ThreadsQueryRequest message. Does not implicitly {@link model.ThreadsQueryRequest.verify|verify} messages.
         * @param message ThreadsQueryRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.ThreadsQueryRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ThreadsQueryRequest message, length delimited. Does not implicitly {@link model.ThreadsQueryRequest.verify|verify} messages.
         * @param message ThreadsQueryRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.ThreadsQueryRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ThreadsQueryRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.ThreadsQueryRequest & model.ThreadsQueryRequest.$Shape} ThreadsQueryRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.ThreadsQueryRequest & model.ThreadsQueryRequest.$Shape;

        /**
         * Decodes a ThreadsQueryRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.ThreadsQueryRequest & model.ThreadsQueryRequest.$Shape} ThreadsQueryRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.ThreadsQueryRequest & model.ThreadsQueryRequest.$Shape;

        /**
         * Verifies a ThreadsQueryRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ThreadsQueryRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ThreadsQueryRequest
         */
        static fromObject(object: { [k: string]: any }): model.ThreadsQueryRequest;

        /**
         * Creates a plain object from a ThreadsQueryRequest message. Also converts values to other types if specified.
         * @param message ThreadsQueryRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.ThreadsQueryRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ThreadsQueryRequest to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for ThreadsQueryRequest
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace ThreadsQueryRequest {

        /** Properties of a ThreadsQueryRequest. */
        interface $Properties {

            /** ThreadsQueryRequest last */
            last?: (number|Long|null);

            /** ThreadsQueryRequest size */
            size?: (number|null);

            /** ThreadsQueryRequest sort */
            sort?: (model.Sort|null);

            /** ThreadsQueryRequest categoryId */
            categoryId?: (number|Long|null);

            /** ThreadsQueryRequest tagIds */
            tagIds?: ((number|Long)[]|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a ThreadsQueryRequest. */
        type $Shape = model.ThreadsQueryRequest.$Properties;
    }

    /**
     * Properties of a PostsQueryRequest.
     * @deprecated Use model.PostsQueryRequest.$Properties instead.
     */
    interface IPostsQueryRequest extends model.PostsQueryRequest.$Properties {
    }

    /** Represents a PostsQueryRequest. */
    class PostsQueryRequest {

        /**
         * Constructs a new PostsQueryRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.PostsQueryRequest.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** PostsQueryRequest threadId. */
        threadId: (number|Long);

        /** PostsQueryRequest last. */
        last: (number|Long);

        /** PostsQueryRequest top. */
        top: (number|Long);

        /** PostsQueryRequest size. */
        size: number;

        /** PostsQueryRequest sort. */
        sort: model.Sort;

        /** PostsQueryRequest onlyAuthor. */
        onlyAuthor: boolean;

        /** PostsQueryRequest shouldStatistic. */
        shouldStatistic: boolean;

        /**
         * Creates a new PostsQueryRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PostsQueryRequest instance
         */
        static create(properties: model.PostsQueryRequest.$Shape): model.PostsQueryRequest & model.PostsQueryRequest.$Shape;
        static create(properties?: model.PostsQueryRequest.$Properties): model.PostsQueryRequest;

        /**
         * Encodes the specified PostsQueryRequest message. Does not implicitly {@link model.PostsQueryRequest.verify|verify} messages.
         * @param message PostsQueryRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.PostsQueryRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PostsQueryRequest message, length delimited. Does not implicitly {@link model.PostsQueryRequest.verify|verify} messages.
         * @param message PostsQueryRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.PostsQueryRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PostsQueryRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.PostsQueryRequest & model.PostsQueryRequest.$Shape} PostsQueryRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.PostsQueryRequest & model.PostsQueryRequest.$Shape;

        /**
         * Decodes a PostsQueryRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.PostsQueryRequest & model.PostsQueryRequest.$Shape} PostsQueryRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.PostsQueryRequest & model.PostsQueryRequest.$Shape;

        /**
         * Verifies a PostsQueryRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PostsQueryRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PostsQueryRequest
         */
        static fromObject(object: { [k: string]: any }): model.PostsQueryRequest;

        /**
         * Creates a plain object from a PostsQueryRequest message. Also converts values to other types if specified.
         * @param message PostsQueryRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.PostsQueryRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PostsQueryRequest to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for PostsQueryRequest
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace PostsQueryRequest {

        /** Properties of a PostsQueryRequest. */
        interface $Properties {

            /** PostsQueryRequest threadId */
            threadId?: (number|Long|null);

            /** PostsQueryRequest last */
            last?: (number|Long|null);

            /** PostsQueryRequest top */
            top?: (number|Long|null);

            /** PostsQueryRequest size */
            size?: (number|null);

            /** PostsQueryRequest sort */
            sort?: (model.Sort|null);

            /** PostsQueryRequest onlyAuthor */
            onlyAuthor?: (boolean|null);

            /** PostsQueryRequest shouldStatistic */
            shouldStatistic?: (boolean|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a PostsQueryRequest. */
        type $Shape = model.PostsQueryRequest.$Properties;
    }

    /**
     * Properties of a PostsQueryRequestEx.
     * @deprecated Use model.PostsQueryRequestEx.$Properties instead.
     */
    interface IPostsQueryRequestEx extends model.PostsQueryRequestEx.$Properties {
    }

    /** Represents a PostsQueryRequestEx. */
    class PostsQueryRequestEx {

        /**
         * Constructs a new PostsQueryRequestEx.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.PostsQueryRequestEx.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** PostsQueryRequestEx threadId. */
        threadId: (number|Long);

        /** PostsQueryRequestEx last. */
        last: (number|Long);

        /** PostsQueryRequestEx top. */
        top: (number|Long);

        /** PostsQueryRequestEx size. */
        size: number;

        /** PostsQueryRequestEx sort. */
        sort: model.Sort;

        /** PostsQueryRequestEx onlyAuthor. */
        onlyAuthor: boolean;

        /** PostsQueryRequestEx direction. */
        direction: model.LoadDirection;

        /**
         * Creates a new PostsQueryRequestEx instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PostsQueryRequestEx instance
         */
        static create(properties: model.PostsQueryRequestEx.$Shape): model.PostsQueryRequestEx & model.PostsQueryRequestEx.$Shape;
        static create(properties?: model.PostsQueryRequestEx.$Properties): model.PostsQueryRequestEx;

        /**
         * Encodes the specified PostsQueryRequestEx message. Does not implicitly {@link model.PostsQueryRequestEx.verify|verify} messages.
         * @param message PostsQueryRequestEx message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.PostsQueryRequestEx.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PostsQueryRequestEx message, length delimited. Does not implicitly {@link model.PostsQueryRequestEx.verify|verify} messages.
         * @param message PostsQueryRequestEx message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.PostsQueryRequestEx.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PostsQueryRequestEx message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.PostsQueryRequestEx & model.PostsQueryRequestEx.$Shape} PostsQueryRequestEx
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.PostsQueryRequestEx & model.PostsQueryRequestEx.$Shape;

        /**
         * Decodes a PostsQueryRequestEx message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.PostsQueryRequestEx & model.PostsQueryRequestEx.$Shape} PostsQueryRequestEx
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.PostsQueryRequestEx & model.PostsQueryRequestEx.$Shape;

        /**
         * Verifies a PostsQueryRequestEx message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PostsQueryRequestEx message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PostsQueryRequestEx
         */
        static fromObject(object: { [k: string]: any }): model.PostsQueryRequestEx;

        /**
         * Creates a plain object from a PostsQueryRequestEx message. Also converts values to other types if specified.
         * @param message PostsQueryRequestEx
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.PostsQueryRequestEx, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PostsQueryRequestEx to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for PostsQueryRequestEx
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace PostsQueryRequestEx {

        /** Properties of a PostsQueryRequestEx. */
        interface $Properties {

            /** PostsQueryRequestEx threadId */
            threadId?: (number|Long|null);

            /** PostsQueryRequestEx last */
            last?: (number|Long|null);

            /** PostsQueryRequestEx top */
            top?: (number|Long|null);

            /** PostsQueryRequestEx size */
            size?: (number|null);

            /** PostsQueryRequestEx sort */
            sort?: (model.Sort|null);

            /** PostsQueryRequestEx onlyAuthor */
            onlyAuthor?: (boolean|null);

            /** PostsQueryRequestEx direction */
            direction?: (model.LoadDirection|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a PostsQueryRequestEx. */
        type $Shape = model.PostsQueryRequestEx.$Properties;
    }

    /**
     * Properties of a SearchRequest.
     * @deprecated Use model.SearchRequest.$Properties instead.
     */
    interface ISearchRequest extends model.SearchRequest.$Properties {
    }

    /** Represents a SearchRequest. */
    class SearchRequest {

        /**
         * Constructs a new SearchRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.SearchRequest.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** SearchRequest keyword. */
        keyword: string;

        /** SearchRequest pageSize. */
        pageSize: number;

        /** SearchRequest offset. */
        offset: number;

        /**
         * Creates a new SearchRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SearchRequest instance
         */
        static create(properties: model.SearchRequest.$Shape): model.SearchRequest & model.SearchRequest.$Shape;
        static create(properties?: model.SearchRequest.$Properties): model.SearchRequest;

        /**
         * Encodes the specified SearchRequest message. Does not implicitly {@link model.SearchRequest.verify|verify} messages.
         * @param message SearchRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.SearchRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SearchRequest message, length delimited. Does not implicitly {@link model.SearchRequest.verify|verify} messages.
         * @param message SearchRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.SearchRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SearchRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.SearchRequest & model.SearchRequest.$Shape} SearchRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.SearchRequest & model.SearchRequest.$Shape;

        /**
         * Decodes a SearchRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.SearchRequest & model.SearchRequest.$Shape} SearchRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.SearchRequest & model.SearchRequest.$Shape;

        /**
         * Verifies a SearchRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SearchRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SearchRequest
         */
        static fromObject(object: { [k: string]: any }): model.SearchRequest;

        /**
         * Creates a plain object from a SearchRequest message. Also converts values to other types if specified.
         * @param message SearchRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.SearchRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SearchRequest to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for SearchRequest
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace SearchRequest {

        /** Properties of a SearchRequest. */
        interface $Properties {

            /** SearchRequest keyword */
            keyword?: (string|null);

            /** SearchRequest pageSize */
            pageSize?: (number|null);

            /** SearchRequest offset */
            offset?: (number|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a SearchRequest. */
        type $Shape = model.SearchRequest.$Properties;
    }

    /**
     * Properties of a TagsRequest.
     * @deprecated Use model.TagsRequest.$Properties instead.
     */
    interface ITagsRequest extends model.TagsRequest.$Properties {
    }

    /** Represents a TagsRequest. */
    class TagsRequest {

        /**
         * Constructs a new TagsRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.TagsRequest.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** TagsRequest all. */
        all: boolean;

        /**
         * Creates a new TagsRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TagsRequest instance
         */
        static create(properties: model.TagsRequest.$Shape): model.TagsRequest & model.TagsRequest.$Shape;
        static create(properties?: model.TagsRequest.$Properties): model.TagsRequest;

        /**
         * Encodes the specified TagsRequest message. Does not implicitly {@link model.TagsRequest.verify|verify} messages.
         * @param message TagsRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.TagsRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TagsRequest message, length delimited. Does not implicitly {@link model.TagsRequest.verify|verify} messages.
         * @param message TagsRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.TagsRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TagsRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.TagsRequest & model.TagsRequest.$Shape} TagsRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.TagsRequest & model.TagsRequest.$Shape;

        /**
         * Decodes a TagsRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.TagsRequest & model.TagsRequest.$Shape} TagsRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.TagsRequest & model.TagsRequest.$Shape;

        /**
         * Verifies a TagsRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TagsRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TagsRequest
         */
        static fromObject(object: { [k: string]: any }): model.TagsRequest;

        /**
         * Creates a plain object from a TagsRequest message. Also converts values to other types if specified.
         * @param message TagsRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.TagsRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TagsRequest to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for TagsRequest
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace TagsRequest {

        /** Properties of a TagsRequest. */
        interface $Properties {

            /** TagsRequest all */
            all?: (boolean|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a TagsRequest. */
        type $Shape = model.TagsRequest.$Properties;
    }

    /**
     * Properties of a NotificationQueryRequest.
     * @deprecated Use model.NotificationQueryRequest.$Properties instead.
     */
    interface INotificationQueryRequest extends model.NotificationQueryRequest.$Properties {
    }

    /** Represents a NotificationQueryRequest. */
    class NotificationQueryRequest {

        /**
         * Constructs a new NotificationQueryRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.NotificationQueryRequest.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** NotificationQueryRequest last. */
        last: (number|Long);

        /** NotificationQueryRequest pageSize. */
        pageSize: (number|Long);

        /** NotificationQueryRequest onlyUnread. */
        onlyUnread: boolean;

        /** NotificationQueryRequest type. */
        type: model.NotificationType;

        /**
         * Creates a new NotificationQueryRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns NotificationQueryRequest instance
         */
        static create(properties: model.NotificationQueryRequest.$Shape): model.NotificationQueryRequest & model.NotificationQueryRequest.$Shape;
        static create(properties?: model.NotificationQueryRequest.$Properties): model.NotificationQueryRequest;

        /**
         * Encodes the specified NotificationQueryRequest message. Does not implicitly {@link model.NotificationQueryRequest.verify|verify} messages.
         * @param message NotificationQueryRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.NotificationQueryRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified NotificationQueryRequest message, length delimited. Does not implicitly {@link model.NotificationQueryRequest.verify|verify} messages.
         * @param message NotificationQueryRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.NotificationQueryRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a NotificationQueryRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.NotificationQueryRequest & model.NotificationQueryRequest.$Shape} NotificationQueryRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.NotificationQueryRequest & model.NotificationQueryRequest.$Shape;

        /**
         * Decodes a NotificationQueryRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.NotificationQueryRequest & model.NotificationQueryRequest.$Shape} NotificationQueryRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.NotificationQueryRequest & model.NotificationQueryRequest.$Shape;

        /**
         * Verifies a NotificationQueryRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a NotificationQueryRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns NotificationQueryRequest
         */
        static fromObject(object: { [k: string]: any }): model.NotificationQueryRequest;

        /**
         * Creates a plain object from a NotificationQueryRequest message. Also converts values to other types if specified.
         * @param message NotificationQueryRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.NotificationQueryRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this NotificationQueryRequest to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for NotificationQueryRequest
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace NotificationQueryRequest {

        /** Properties of a NotificationQueryRequest. */
        interface $Properties {

            /** NotificationQueryRequest last */
            last?: (number|Long|null);

            /** NotificationQueryRequest pageSize */
            pageSize?: (number|Long|null);

            /** NotificationQueryRequest onlyUnread */
            onlyUnread?: (boolean|null);

            /** NotificationQueryRequest type */
            type?: (model.NotificationType|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a NotificationQueryRequest. */
        type $Shape = model.NotificationQueryRequest.$Properties;
    }

    /**
     * Properties of a ThreadsResponse.
     * @deprecated Use model.ThreadsResponse.$Properties instead.
     */
    interface IThreadsResponse extends model.ThreadsResponse.$Properties {
    }

    /** Represents a ThreadsResponse. */
    class ThreadsResponse {

        /**
         * Constructs a new ThreadsResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.ThreadsResponse.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** ThreadsResponse threads. */
        threads: model.Thread.$Properties[];

        /**
         * Creates a new ThreadsResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ThreadsResponse instance
         */
        static create(properties: model.ThreadsResponse.$Shape): model.ThreadsResponse & model.ThreadsResponse.$Shape;
        static create(properties?: model.ThreadsResponse.$Properties): model.ThreadsResponse;

        /**
         * Encodes the specified ThreadsResponse message. Does not implicitly {@link model.ThreadsResponse.verify|verify} messages.
         * @param message ThreadsResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.ThreadsResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ThreadsResponse message, length delimited. Does not implicitly {@link model.ThreadsResponse.verify|verify} messages.
         * @param message ThreadsResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.ThreadsResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ThreadsResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.ThreadsResponse & model.ThreadsResponse.$Shape} ThreadsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.ThreadsResponse & model.ThreadsResponse.$Shape;

        /**
         * Decodes a ThreadsResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.ThreadsResponse & model.ThreadsResponse.$Shape} ThreadsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.ThreadsResponse & model.ThreadsResponse.$Shape;

        /**
         * Verifies a ThreadsResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ThreadsResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ThreadsResponse
         */
        static fromObject(object: { [k: string]: any }): model.ThreadsResponse;

        /**
         * Creates a plain object from a ThreadsResponse message. Also converts values to other types if specified.
         * @param message ThreadsResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.ThreadsResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ThreadsResponse to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for ThreadsResponse
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace ThreadsResponse {

        /** Properties of a ThreadsResponse. */
        interface $Properties {

            /** ThreadsResponse threads */
            threads?: (model.Thread.$Properties[]|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a ThreadsResponse. */
        type $Shape = model.ThreadsResponse.$Properties;
    }

    /**
     * Properties of a PostsResponse.
     * @deprecated Use model.PostsResponse.$Properties instead.
     */
    interface IPostsResponse extends model.PostsResponse.$Properties {
    }

    /** Represents a PostsResponse. */
    class PostsResponse {

        /**
         * Constructs a new PostsResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.PostsResponse.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** PostsResponse posts. */
        posts: model.Post.$Properties[];

        /** PostsResponse total. */
        total: (number|Long);

        /**
         * Creates a new PostsResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PostsResponse instance
         */
        static create(properties: model.PostsResponse.$Shape): model.PostsResponse & model.PostsResponse.$Shape;
        static create(properties?: model.PostsResponse.$Properties): model.PostsResponse;

        /**
         * Encodes the specified PostsResponse message. Does not implicitly {@link model.PostsResponse.verify|verify} messages.
         * @param message PostsResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.PostsResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PostsResponse message, length delimited. Does not implicitly {@link model.PostsResponse.verify|verify} messages.
         * @param message PostsResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.PostsResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PostsResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.PostsResponse & model.PostsResponse.$Shape} PostsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.PostsResponse & model.PostsResponse.$Shape;

        /**
         * Decodes a PostsResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.PostsResponse & model.PostsResponse.$Shape} PostsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.PostsResponse & model.PostsResponse.$Shape;

        /**
         * Verifies a PostsResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PostsResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PostsResponse
         */
        static fromObject(object: { [k: string]: any }): model.PostsResponse;

        /**
         * Creates a plain object from a PostsResponse message. Also converts values to other types if specified.
         * @param message PostsResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.PostsResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PostsResponse to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for PostsResponse
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace PostsResponse {

        /** Properties of a PostsResponse. */
        interface $Properties {

            /** PostsResponse posts */
            posts?: (model.Post.$Properties[]|null);

            /** PostsResponse total */
            total?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a PostsResponse. */
        type $Shape = model.PostsResponse.$Properties;
    }

    /**
     * Properties of a RateRequest.
     * @deprecated Use model.RateRequest.$Properties instead.
     */
    interface IRateRequest extends model.RateRequest.$Properties {
    }

    /** Represents a RateRequest. */
    class RateRequest {

        /**
         * Constructs a new RateRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.RateRequest.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** RateRequest id. */
        id: (number|Long);

        /** RateRequest type. */
        type: model.RateType;

        /**
         * Creates a new RateRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns RateRequest instance
         */
        static create(properties: model.RateRequest.$Shape): model.RateRequest & model.RateRequest.$Shape;
        static create(properties?: model.RateRequest.$Properties): model.RateRequest;

        /**
         * Encodes the specified RateRequest message. Does not implicitly {@link model.RateRequest.verify|verify} messages.
         * @param message RateRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.RateRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified RateRequest message, length delimited. Does not implicitly {@link model.RateRequest.verify|verify} messages.
         * @param message RateRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.RateRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RateRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.RateRequest & model.RateRequest.$Shape} RateRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.RateRequest & model.RateRequest.$Shape;

        /**
         * Decodes a RateRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.RateRequest & model.RateRequest.$Shape} RateRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.RateRequest & model.RateRequest.$Shape;

        /**
         * Verifies a RateRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a RateRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns RateRequest
         */
        static fromObject(object: { [k: string]: any }): model.RateRequest;

        /**
         * Creates a plain object from a RateRequest message. Also converts values to other types if specified.
         * @param message RateRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.RateRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this RateRequest to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for RateRequest
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace RateRequest {

        /** Properties of a RateRequest. */
        interface $Properties {

            /** RateRequest id */
            id?: (number|Long|null);

            /** RateRequest type */
            type?: (model.RateType|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a RateRequest. */
        type $Shape = model.RateRequest.$Properties;
    }

    /**
     * Properties of an AppreciateRequest.
     * @deprecated Use model.AppreciateRequest.$Properties instead.
     */
    interface IAppreciateRequest extends model.AppreciateRequest.$Properties {
    }

    /** Represents an AppreciateRequest. */
    class AppreciateRequest {

        /**
         * Constructs a new AppreciateRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.AppreciateRequest.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** AppreciateRequest id. */
        id: (number|Long);

        /** AppreciateRequest amount. */
        amount: number;

        /**
         * Creates a new AppreciateRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns AppreciateRequest instance
         */
        static create(properties: model.AppreciateRequest.$Shape): model.AppreciateRequest & model.AppreciateRequest.$Shape;
        static create(properties?: model.AppreciateRequest.$Properties): model.AppreciateRequest;

        /**
         * Encodes the specified AppreciateRequest message. Does not implicitly {@link model.AppreciateRequest.verify|verify} messages.
         * @param message AppreciateRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.AppreciateRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified AppreciateRequest message, length delimited. Does not implicitly {@link model.AppreciateRequest.verify|verify} messages.
         * @param message AppreciateRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.AppreciateRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AppreciateRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.AppreciateRequest & model.AppreciateRequest.$Shape} AppreciateRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.AppreciateRequest & model.AppreciateRequest.$Shape;

        /**
         * Decodes an AppreciateRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.AppreciateRequest & model.AppreciateRequest.$Shape} AppreciateRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.AppreciateRequest & model.AppreciateRequest.$Shape;

        /**
         * Verifies an AppreciateRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an AppreciateRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns AppreciateRequest
         */
        static fromObject(object: { [k: string]: any }): model.AppreciateRequest;

        /**
         * Creates a plain object from an AppreciateRequest message. Also converts values to other types if specified.
         * @param message AppreciateRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.AppreciateRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this AppreciateRequest to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for AppreciateRequest
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace AppreciateRequest {

        /** Properties of an AppreciateRequest. */
        interface $Properties {

            /** AppreciateRequest id */
            id?: (number|Long|null);

            /** AppreciateRequest amount */
            amount?: (number|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of an AppreciateRequest. */
        type $Shape = model.AppreciateRequest.$Properties;
    }

    /**
     * Properties of a FavRequest.
     * @deprecated Use model.FavRequest.$Properties instead.
     */
    interface IFavRequest extends model.FavRequest.$Properties {
    }

    /** Represents a FavRequest. */
    class FavRequest {

        /**
         * Constructs a new FavRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.FavRequest.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** FavRequest id. */
        id: (number|Long);

        /** FavRequest isFav. */
        isFav: boolean;

        /**
         * Creates a new FavRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FavRequest instance
         */
        static create(properties: model.FavRequest.$Shape): model.FavRequest & model.FavRequest.$Shape;
        static create(properties?: model.FavRequest.$Properties): model.FavRequest;

        /**
         * Encodes the specified FavRequest message. Does not implicitly {@link model.FavRequest.verify|verify} messages.
         * @param message FavRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.FavRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified FavRequest message, length delimited. Does not implicitly {@link model.FavRequest.verify|verify} messages.
         * @param message FavRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.FavRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FavRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.FavRequest & model.FavRequest.$Shape} FavRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.FavRequest & model.FavRequest.$Shape;

        /**
         * Decodes a FavRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.FavRequest & model.FavRequest.$Shape} FavRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.FavRequest & model.FavRequest.$Shape;

        /**
         * Verifies a FavRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a FavRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns FavRequest
         */
        static fromObject(object: { [k: string]: any }): model.FavRequest;

        /**
         * Creates a plain object from a FavRequest message. Also converts values to other types if specified.
         * @param message FavRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.FavRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this FavRequest to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for FavRequest
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace FavRequest {

        /** Properties of a FavRequest. */
        interface $Properties {

            /** FavRequest id */
            id?: (number|Long|null);

            /** FavRequest isFav */
            isFav?: (boolean|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a FavRequest. */
        type $Shape = model.FavRequest.$Properties;
    }

    /**
     * Properties of a IDRequest.
     * @deprecated Use model.IDRequest.$Properties instead.
     */
    interface IIDRequest extends model.IDRequest.$Properties {
    }

    /** Represents a IDRequest. */
    class IDRequest {

        /**
         * Constructs a new IDRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.IDRequest.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** IDRequest id. */
        id: (number|Long);

        /**
         * Creates a new IDRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns IDRequest instance
         */
        static create(properties: model.IDRequest.$Shape): model.IDRequest & model.IDRequest.$Shape;
        static create(properties?: model.IDRequest.$Properties): model.IDRequest;

        /**
         * Encodes the specified IDRequest message. Does not implicitly {@link model.IDRequest.verify|verify} messages.
         * @param message IDRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.IDRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified IDRequest message, length delimited. Does not implicitly {@link model.IDRequest.verify|verify} messages.
         * @param message IDRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.IDRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a IDRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.IDRequest & model.IDRequest.$Shape} IDRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.IDRequest & model.IDRequest.$Shape;

        /**
         * Decodes a IDRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.IDRequest & model.IDRequest.$Shape} IDRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.IDRequest & model.IDRequest.$Shape;

        /**
         * Verifies a IDRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a IDRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns IDRequest
         */
        static fromObject(object: { [k: string]: any }): model.IDRequest;

        /**
         * Creates a plain object from a IDRequest message. Also converts values to other types if specified.
         * @param message IDRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.IDRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this IDRequest to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for IDRequest
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace IDRequest {

        /** Properties of a IDRequest. */
        interface $Properties {

            /** IDRequest id */
            id?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a IDRequest. */
        type $Shape = model.IDRequest.$Properties;
    }

    /**
     * Properties of a CategoriesResponse.
     * @deprecated Use model.CategoriesResponse.$Properties instead.
     */
    interface ICategoriesResponse extends model.CategoriesResponse.$Properties {
    }

    /** Represents a CategoriesResponse. */
    class CategoriesResponse {

        /**
         * Constructs a new CategoriesResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.CategoriesResponse.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** CategoriesResponse categories. */
        categories: model.Category.$Properties[];

        /**
         * Creates a new CategoriesResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns CategoriesResponse instance
         */
        static create(properties: model.CategoriesResponse.$Shape): model.CategoriesResponse & model.CategoriesResponse.$Shape;
        static create(properties?: model.CategoriesResponse.$Properties): model.CategoriesResponse;

        /**
         * Encodes the specified CategoriesResponse message. Does not implicitly {@link model.CategoriesResponse.verify|verify} messages.
         * @param message CategoriesResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.CategoriesResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified CategoriesResponse message, length delimited. Does not implicitly {@link model.CategoriesResponse.verify|verify} messages.
         * @param message CategoriesResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.CategoriesResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CategoriesResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.CategoriesResponse & model.CategoriesResponse.$Shape} CategoriesResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.CategoriesResponse & model.CategoriesResponse.$Shape;

        /**
         * Decodes a CategoriesResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.CategoriesResponse & model.CategoriesResponse.$Shape} CategoriesResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.CategoriesResponse & model.CategoriesResponse.$Shape;

        /**
         * Verifies a CategoriesResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a CategoriesResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns CategoriesResponse
         */
        static fromObject(object: { [k: string]: any }): model.CategoriesResponse;

        /**
         * Creates a plain object from a CategoriesResponse message. Also converts values to other types if specified.
         * @param message CategoriesResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.CategoriesResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this CategoriesResponse to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for CategoriesResponse
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace CategoriesResponse {

        /** Properties of a CategoriesResponse. */
        interface $Properties {

            /** CategoriesResponse categories */
            categories?: (model.Category.$Properties[]|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a CategoriesResponse. */
        type $Shape = model.CategoriesResponse.$Properties;
    }

    /**
     * Properties of a TagsResponse.
     * @deprecated Use model.TagsResponse.$Properties instead.
     */
    interface ITagsResponse extends model.TagsResponse.$Properties {
    }

    /** Represents a TagsResponse. */
    class TagsResponse {

        /**
         * Constructs a new TagsResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.TagsResponse.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** TagsResponse tags. */
        tags: model.Tag.$Properties[];

        /**
         * Creates a new TagsResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TagsResponse instance
         */
        static create(properties: model.TagsResponse.$Shape): model.TagsResponse & model.TagsResponse.$Shape;
        static create(properties?: model.TagsResponse.$Properties): model.TagsResponse;

        /**
         * Encodes the specified TagsResponse message. Does not implicitly {@link model.TagsResponse.verify|verify} messages.
         * @param message TagsResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.TagsResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TagsResponse message, length delimited. Does not implicitly {@link model.TagsResponse.verify|verify} messages.
         * @param message TagsResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.TagsResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TagsResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.TagsResponse & model.TagsResponse.$Shape} TagsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.TagsResponse & model.TagsResponse.$Shape;

        /**
         * Decodes a TagsResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.TagsResponse & model.TagsResponse.$Shape} TagsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.TagsResponse & model.TagsResponse.$Shape;

        /**
         * Verifies a TagsResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TagsResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TagsResponse
         */
        static fromObject(object: { [k: string]: any }): model.TagsResponse;

        /**
         * Creates a plain object from a TagsResponse message. Also converts values to other types if specified.
         * @param message TagsResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.TagsResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TagsResponse to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for TagsResponse
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace TagsResponse {

        /** Properties of a TagsResponse. */
        interface $Properties {

            /** TagsResponse tags */
            tags?: (model.Tag.$Properties[]|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a TagsResponse. */
        type $Shape = model.TagsResponse.$Properties;
    }

    /**
     * Properties of an IdentitiesResponse.
     * @deprecated Use model.IdentitiesResponse.$Properties instead.
     */
    interface IIdentitiesResponse extends model.IdentitiesResponse.$Properties {
    }

    /** Represents an IdentitiesResponse. */
    class IdentitiesResponse {

        /**
         * Constructs a new IdentitiesResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.IdentitiesResponse.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** IdentitiesResponse identities. */
        identities: model.Identity.$Properties[];

        /**
         * Creates a new IdentitiesResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns IdentitiesResponse instance
         */
        static create(properties: model.IdentitiesResponse.$Shape): model.IdentitiesResponse & model.IdentitiesResponse.$Shape;
        static create(properties?: model.IdentitiesResponse.$Properties): model.IdentitiesResponse;

        /**
         * Encodes the specified IdentitiesResponse message. Does not implicitly {@link model.IdentitiesResponse.verify|verify} messages.
         * @param message IdentitiesResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.IdentitiesResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified IdentitiesResponse message, length delimited. Does not implicitly {@link model.IdentitiesResponse.verify|verify} messages.
         * @param message IdentitiesResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.IdentitiesResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an IdentitiesResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.IdentitiesResponse & model.IdentitiesResponse.$Shape} IdentitiesResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.IdentitiesResponse & model.IdentitiesResponse.$Shape;

        /**
         * Decodes an IdentitiesResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.IdentitiesResponse & model.IdentitiesResponse.$Shape} IdentitiesResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.IdentitiesResponse & model.IdentitiesResponse.$Shape;

        /**
         * Verifies an IdentitiesResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an IdentitiesResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns IdentitiesResponse
         */
        static fromObject(object: { [k: string]: any }): model.IdentitiesResponse;

        /**
         * Creates a plain object from an IdentitiesResponse message. Also converts values to other types if specified.
         * @param message IdentitiesResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.IdentitiesResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this IdentitiesResponse to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for IdentitiesResponse
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace IdentitiesResponse {

        /** Properties of an IdentitiesResponse. */
        interface $Properties {

            /** IdentitiesResponse identities */
            identities?: (model.Identity.$Properties[]|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of an IdentitiesResponse. */
        type $Shape = model.IdentitiesResponse.$Properties;
    }

    /**
     * Properties of a Notification.
     * @deprecated Use model.Notification.$Properties instead.
     */
    interface INotification extends model.Notification.$Properties {
    }

    /** Represents a Notification. */
    class Notification {

        /**
         * Constructs a new Notification.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.Notification.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Notification model. */
        model?: (model.Model.$Properties|null);

        /** Notification userId. */
        userId: (number|Long);

        /** Notification type. */
        type: model.NotificationType;

        /** Notification sourceId. */
        sourceId?: (model.UInt64Value.$Properties|null);

        /** Notification source. */
        source?: (model.Any.$Properties|null);

        /** Notification message. */
        message: string;

        /** Notification count. */
        count: (number|Long);

        /** Notification hasRead. */
        hasRead: boolean;

        /** Notification user. */
        user?: (model.User.$Properties|null);

        /** Notification targetId. */
        targetId?: (model.UInt64Value.$Properties|null);

        /** Notification lastUpdateAt. */
        lastUpdateAt: (number|Long);

        /**
         * Creates a new Notification instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Notification instance
         */
        static create(properties: model.Notification.$Shape): model.Notification & model.Notification.$Shape;
        static create(properties?: model.Notification.$Properties): model.Notification;

        /**
         * Encodes the specified Notification message. Does not implicitly {@link model.Notification.verify|verify} messages.
         * @param message Notification message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.Notification.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Notification message, length delimited. Does not implicitly {@link model.Notification.verify|verify} messages.
         * @param message Notification message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.Notification.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Notification message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.Notification & model.Notification.$Shape} Notification
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.Notification & model.Notification.$Shape;

        /**
         * Decodes a Notification message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.Notification & model.Notification.$Shape} Notification
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.Notification & model.Notification.$Shape;

        /**
         * Verifies a Notification message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Notification message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Notification
         */
        static fromObject(object: { [k: string]: any }): model.Notification;

        /**
         * Creates a plain object from a Notification message. Also converts values to other types if specified.
         * @param message Notification
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.Notification, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Notification to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Notification
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Notification {

        /** Properties of a Notification. */
        interface $Properties {

            /** Notification model */
            model?: (model.Model.$Properties|null);

            /** Notification userId */
            userId?: (number|Long|null);

            /** Notification type */
            type?: (model.NotificationType|null);

            /** Notification sourceId */
            sourceId?: (model.UInt64Value.$Properties|null);

            /** Notification source */
            source?: (model.Any.$Properties|null);

            /** Notification message */
            message?: (string|null);

            /** Notification count */
            count?: (number|Long|null);

            /** Notification hasRead */
            hasRead?: (boolean|null);

            /** Notification user */
            user?: (model.User.$Properties|null);

            /** Notification targetId */
            targetId?: (model.UInt64Value.$Properties|null);

            /** Notification lastUpdateAt */
            lastUpdateAt?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Notification. */
        type $Shape = model.Notification.$Properties;
    }

    /**
     * Properties of a NotificationResponse.
     * @deprecated Use model.NotificationResponse.$Properties instead.
     */
    interface INotificationResponse extends model.NotificationResponse.$Properties {
    }

    /** Represents a NotificationResponse. */
    class NotificationResponse {

        /**
         * Constructs a new NotificationResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.NotificationResponse.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** NotificationResponse notifications. */
        notifications: model.Notification.$Properties[];

        /**
         * Creates a new NotificationResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns NotificationResponse instance
         */
        static create(properties: model.NotificationResponse.$Shape): model.NotificationResponse & model.NotificationResponse.$Shape;
        static create(properties?: model.NotificationResponse.$Properties): model.NotificationResponse;

        /**
         * Encodes the specified NotificationResponse message. Does not implicitly {@link model.NotificationResponse.verify|verify} messages.
         * @param message NotificationResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.NotificationResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified NotificationResponse message, length delimited. Does not implicitly {@link model.NotificationResponse.verify|verify} messages.
         * @param message NotificationResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.NotificationResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a NotificationResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.NotificationResponse & model.NotificationResponse.$Shape} NotificationResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.NotificationResponse & model.NotificationResponse.$Shape;

        /**
         * Decodes a NotificationResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.NotificationResponse & model.NotificationResponse.$Shape} NotificationResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.NotificationResponse & model.NotificationResponse.$Shape;

        /**
         * Verifies a NotificationResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a NotificationResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns NotificationResponse
         */
        static fromObject(object: { [k: string]: any }): model.NotificationResponse;

        /**
         * Creates a plain object from a NotificationResponse message. Also converts values to other types if specified.
         * @param message NotificationResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.NotificationResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this NotificationResponse to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for NotificationResponse
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace NotificationResponse {

        /** Properties of a NotificationResponse. */
        interface $Properties {

            /** NotificationResponse notifications */
            notifications?: (model.Notification.$Properties[]|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a NotificationResponse. */
        type $Shape = model.NotificationResponse.$Properties;
    }

    /**
     * Properties of a SystemMessage.
     * @deprecated Use model.SystemMessage.$Properties instead.
     */
    interface ISystemMessage extends model.SystemMessage.$Properties {
    }

    /** Represents a SystemMessage. */
    class SystemMessage {

        /**
         * Constructs a new SystemMessage.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.SystemMessage.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** SystemMessage model. */
        model?: (model.Model.$Properties|null);

        /** SystemMessage title. */
        title: string;

        /** SystemMessage body. */
        body: string;

        /** SystemMessage canRebuttal. */
        canRebuttal?: (model.BoolValue.$Properties|null);

        /** SystemMessage hasRebuttal. */
        hasRebuttal?: (model.BoolValue.$Properties|null);

        /** SystemMessage rebuttalRejected. */
        rebuttalRejected?: (model.BoolValue.$Properties|null);

        /** SystemMessage fromThreadId. */
        fromThreadId?: (model.UInt64Value.$Properties|null);

        /** SystemMessage fromPostId. */
        fromPostId?: (model.UInt64Value.$Properties|null);

        /** SystemMessage fromThread. */
        fromThread?: (model.Thread.$Properties|null);

        /** SystemMessage fromPost. */
        fromPost?: (model.Post.$Properties|null);

        /**
         * Creates a new SystemMessage instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SystemMessage instance
         */
        static create(properties: model.SystemMessage.$Shape): model.SystemMessage & model.SystemMessage.$Shape;
        static create(properties?: model.SystemMessage.$Properties): model.SystemMessage;

        /**
         * Encodes the specified SystemMessage message. Does not implicitly {@link model.SystemMessage.verify|verify} messages.
         * @param message SystemMessage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.SystemMessage.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SystemMessage message, length delimited. Does not implicitly {@link model.SystemMessage.verify|verify} messages.
         * @param message SystemMessage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.SystemMessage.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SystemMessage message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.SystemMessage & model.SystemMessage.$Shape} SystemMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.SystemMessage & model.SystemMessage.$Shape;

        /**
         * Decodes a SystemMessage message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.SystemMessage & model.SystemMessage.$Shape} SystemMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.SystemMessage & model.SystemMessage.$Shape;

        /**
         * Verifies a SystemMessage message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SystemMessage message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SystemMessage
         */
        static fromObject(object: { [k: string]: any }): model.SystemMessage;

        /**
         * Creates a plain object from a SystemMessage message. Also converts values to other types if specified.
         * @param message SystemMessage
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.SystemMessage, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SystemMessage to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for SystemMessage
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace SystemMessage {

        /** Properties of a SystemMessage. */
        interface $Properties {

            /** SystemMessage model */
            model?: (model.Model.$Properties|null);

            /** SystemMessage title */
            title?: (string|null);

            /** SystemMessage body */
            body?: (string|null);

            /** SystemMessage canRebuttal */
            canRebuttal?: (model.BoolValue.$Properties|null);

            /** SystemMessage hasRebuttal */
            hasRebuttal?: (model.BoolValue.$Properties|null);

            /** SystemMessage rebuttalRejected */
            rebuttalRejected?: (model.BoolValue.$Properties|null);

            /** SystemMessage fromThreadId */
            fromThreadId?: (model.UInt64Value.$Properties|null);

            /** SystemMessage fromPostId */
            fromPostId?: (model.UInt64Value.$Properties|null);

            /** SystemMessage fromThread */
            fromThread?: (model.Thread.$Properties|null);

            /** SystemMessage fromPost */
            fromPost?: (model.Post.$Properties|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a SystemMessage. */
        type $Shape = model.SystemMessage.$Properties;
    }

    /**
     * Properties of a Subscribe.
     * @deprecated Use model.Subscribe.$Properties instead.
     */
    interface ISubscribe extends model.Subscribe.$Properties {
    }

    /** Represents a Subscribe. */
    class Subscribe {

        /**
         * Constructs a new Subscribe.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.Subscribe.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Subscribe model. */
        model?: (model.Model.$Properties|null);

        /** Subscribe userId. */
        userId: (number|Long);

        /** Subscribe subscribeMention. */
        subscribeMention?: (model.BoolValue.$Properties|null);

        /** Subscribe subscribePost. */
        subscribePost?: (model.BoolValue.$Properties|null);

        /** Subscribe threadId. */
        threadId: (number|Long);

        /** Subscribe user. */
        user?: (model.User.$Properties|null);

        /** Subscribe thread. */
        thread?: (model.Thread.$Properties|null);

        /**
         * Creates a new Subscribe instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Subscribe instance
         */
        static create(properties: model.Subscribe.$Shape): model.Subscribe & model.Subscribe.$Shape;
        static create(properties?: model.Subscribe.$Properties): model.Subscribe;

        /**
         * Encodes the specified Subscribe message. Does not implicitly {@link model.Subscribe.verify|verify} messages.
         * @param message Subscribe message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.Subscribe.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Subscribe message, length delimited. Does not implicitly {@link model.Subscribe.verify|verify} messages.
         * @param message Subscribe message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.Subscribe.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Subscribe message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.Subscribe & model.Subscribe.$Shape} Subscribe
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.Subscribe & model.Subscribe.$Shape;

        /**
         * Decodes a Subscribe message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.Subscribe & model.Subscribe.$Shape} Subscribe
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.Subscribe & model.Subscribe.$Shape;

        /**
         * Verifies a Subscribe message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Subscribe message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Subscribe
         */
        static fromObject(object: { [k: string]: any }): model.Subscribe;

        /**
         * Creates a plain object from a Subscribe message. Also converts values to other types if specified.
         * @param message Subscribe
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.Subscribe, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Subscribe to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Subscribe
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Subscribe {

        /** Properties of a Subscribe. */
        interface $Properties {

            /** Subscribe model */
            model?: (model.Model.$Properties|null);

            /** Subscribe userId */
            userId?: (number|Long|null);

            /** Subscribe subscribeMention */
            subscribeMention?: (model.BoolValue.$Properties|null);

            /** Subscribe subscribePost */
            subscribePost?: (model.BoolValue.$Properties|null);

            /** Subscribe threadId */
            threadId?: (number|Long|null);

            /** Subscribe user */
            user?: (model.User.$Properties|null);

            /** Subscribe thread */
            thread?: (model.Thread.$Properties|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Subscribe. */
        type $Shape = model.Subscribe.$Properties;
    }

    /**
     * Properties of a CountReply.
     * @deprecated Use model.CountReply.$Properties instead.
     */
    interface ICountReply extends model.CountReply.$Properties {
    }

    /** Represents a CountReply. */
    class CountReply {

        /**
         * Constructs a new CountReply.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.CountReply.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** CountReply count. */
        count: (number|Long);

        /**
         * Creates a new CountReply instance using the specified properties.
         * @param [properties] Properties to set
         * @returns CountReply instance
         */
        static create(properties: model.CountReply.$Shape): model.CountReply & model.CountReply.$Shape;
        static create(properties?: model.CountReply.$Properties): model.CountReply;

        /**
         * Encodes the specified CountReply message. Does not implicitly {@link model.CountReply.verify|verify} messages.
         * @param message CountReply message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.CountReply.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified CountReply message, length delimited. Does not implicitly {@link model.CountReply.verify|verify} messages.
         * @param message CountReply message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.CountReply.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CountReply message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.CountReply & model.CountReply.$Shape} CountReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.CountReply & model.CountReply.$Shape;

        /**
         * Decodes a CountReply message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.CountReply & model.CountReply.$Shape} CountReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.CountReply & model.CountReply.$Shape;

        /**
         * Verifies a CountReply message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a CountReply message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns CountReply
         */
        static fromObject(object: { [k: string]: any }): model.CountReply;

        /**
         * Creates a plain object from a CountReply message. Also converts values to other types if specified.
         * @param message CountReply
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.CountReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this CountReply to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for CountReply
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace CountReply {

        /** Properties of a CountReply. */
        interface $Properties {

            /** CountReply count */
            count?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a CountReply. */
        type $Shape = model.CountReply.$Properties;
    }

    /**
     * Properties of a QuotaResponse.
     * @deprecated Use model.QuotaResponse.$Properties instead.
     */
    interface IQuotaResponse extends model.QuotaResponse.$Properties {
    }

    /** Represents a QuotaResponse. */
    class QuotaResponse {

        /**
         * Constructs a new QuotaResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.QuotaResponse.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** QuotaResponse monthlyRemain. */
        monthlyRemain: (number|Long);

        /** QuotaResponse remain. */
        remain: (number|Long);

        /**
         * Creates a new QuotaResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns QuotaResponse instance
         */
        static create(properties: model.QuotaResponse.$Shape): model.QuotaResponse & model.QuotaResponse.$Shape;
        static create(properties?: model.QuotaResponse.$Properties): model.QuotaResponse;

        /**
         * Encodes the specified QuotaResponse message. Does not implicitly {@link model.QuotaResponse.verify|verify} messages.
         * @param message QuotaResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.QuotaResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified QuotaResponse message, length delimited. Does not implicitly {@link model.QuotaResponse.verify|verify} messages.
         * @param message QuotaResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.QuotaResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a QuotaResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.QuotaResponse & model.QuotaResponse.$Shape} QuotaResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.QuotaResponse & model.QuotaResponse.$Shape;

        /**
         * Decodes a QuotaResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.QuotaResponse & model.QuotaResponse.$Shape} QuotaResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.QuotaResponse & model.QuotaResponse.$Shape;

        /**
         * Verifies a QuotaResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a QuotaResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns QuotaResponse
         */
        static fromObject(object: { [k: string]: any }): model.QuotaResponse;

        /**
         * Creates a plain object from a QuotaResponse message. Also converts values to other types if specified.
         * @param message QuotaResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.QuotaResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this QuotaResponse to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for QuotaResponse
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace QuotaResponse {

        /** Properties of a QuotaResponse. */
        interface $Properties {

            /** QuotaResponse monthlyRemain */
            monthlyRemain?: (number|Long|null);

            /** QuotaResponse remain */
            remain?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a QuotaResponse. */
        type $Shape = model.QuotaResponse.$Properties;
    }

    /**
     * Properties of a Punishment.
     * @deprecated Use model.Punishment.$Properties instead.
     */
    interface IPunishment extends model.Punishment.$Properties {
    }

    /** Represents a Punishment. */
    class Punishment {

        /**
         * Constructs a new Punishment.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.Punishment.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Punishment model. */
        model?: (model.Model.$Properties|null);

        /** Punishment endAt. */
        endAt?: (model.Timestamp.$Properties|null);

        /** Punishment userId. */
        userId?: (model.UInt64Value.$Properties|null);

        /** Punishment identityId. */
        identityId?: (model.UInt64Value.$Properties|null);

        /** Punishment type. */
        type: number;

        /** Punishment reason. */
        reason: string;

        /** Punishment categoryId. */
        categoryId?: (model.UInt64Value.$Properties|null);

        /** Punishment fromThreadId. */
        fromThreadId?: (model.UInt64Value.$Properties|null);

        /** Punishment fromPostId. */
        fromPostId?: (model.UInt64Value.$Properties|null);

        /** Punishment fromThread. */
        fromThread?: (model.Thread.$Properties|null);

        /** Punishment fromPost. */
        fromPost?: (model.Post.$Properties|null);

        /** Punishment banUser. */
        banUser: boolean;

        /** Punishment days. */
        days: (number|Long);

        /** Punishment category. */
        category?: (model.Category.$Properties|null);

        /** Punishment user. */
        user?: (model.User.$Properties|null);

        /** Punishment identity. */
        identity?: (model.Identity.$Properties|null);

        /** Punishment announcementThreadId. */
        announcementThreadId: (number|Long);

        /**
         * Creates a new Punishment instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Punishment instance
         */
        static create(properties: model.Punishment.$Shape): model.Punishment & model.Punishment.$Shape;
        static create(properties?: model.Punishment.$Properties): model.Punishment;

        /**
         * Encodes the specified Punishment message. Does not implicitly {@link model.Punishment.verify|verify} messages.
         * @param message Punishment message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.Punishment.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Punishment message, length delimited. Does not implicitly {@link model.Punishment.verify|verify} messages.
         * @param message Punishment message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.Punishment.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Punishment message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.Punishment & model.Punishment.$Shape} Punishment
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.Punishment & model.Punishment.$Shape;

        /**
         * Decodes a Punishment message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.Punishment & model.Punishment.$Shape} Punishment
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.Punishment & model.Punishment.$Shape;

        /**
         * Verifies a Punishment message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Punishment message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Punishment
         */
        static fromObject(object: { [k: string]: any }): model.Punishment;

        /**
         * Creates a plain object from a Punishment message. Also converts values to other types if specified.
         * @param message Punishment
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.Punishment, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Punishment to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Punishment
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Punishment {

        /** Properties of a Punishment. */
        interface $Properties {

            /** Punishment model */
            model?: (model.Model.$Properties|null);

            /** Punishment endAt */
            endAt?: (model.Timestamp.$Properties|null);

            /** Punishment userId */
            userId?: (model.UInt64Value.$Properties|null);

            /** Punishment identityId */
            identityId?: (model.UInt64Value.$Properties|null);

            /** Punishment type */
            type?: (number|null);

            /** Punishment reason */
            reason?: (string|null);

            /** Punishment categoryId */
            categoryId?: (model.UInt64Value.$Properties|null);

            /** Punishment fromThreadId */
            fromThreadId?: (model.UInt64Value.$Properties|null);

            /** Punishment fromPostId */
            fromPostId?: (model.UInt64Value.$Properties|null);

            /** Punishment fromThread */
            fromThread?: (model.Thread.$Properties|null);

            /** Punishment fromPost */
            fromPost?: (model.Post.$Properties|null);

            /** Punishment banUser */
            banUser?: (boolean|null);

            /** Punishment days */
            days?: (number|Long|null);

            /** Punishment category */
            category?: (model.Category.$Properties|null);

            /** Punishment user */
            user?: (model.User.$Properties|null);

            /** Punishment identity */
            identity?: (model.Identity.$Properties|null);

            /** Punishment announcementThreadId */
            announcementThreadId?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Punishment. */
        type $Shape = model.Punishment.$Properties;
    }

    /**
     * Properties of a PunishmentsResponse.
     * @deprecated Use model.PunishmentsResponse.$Properties instead.
     */
    interface IPunishmentsResponse extends model.PunishmentsResponse.$Properties {
    }

    /** Represents a PunishmentsResponse. */
    class PunishmentsResponse {

        /**
         * Constructs a new PunishmentsResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.PunishmentsResponse.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** PunishmentsResponse punishments. */
        punishments: model.Punishment.$Properties[];

        /**
         * Creates a new PunishmentsResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PunishmentsResponse instance
         */
        static create(properties: model.PunishmentsResponse.$Shape): model.PunishmentsResponse & model.PunishmentsResponse.$Shape;
        static create(properties?: model.PunishmentsResponse.$Properties): model.PunishmentsResponse;

        /**
         * Encodes the specified PunishmentsResponse message. Does not implicitly {@link model.PunishmentsResponse.verify|verify} messages.
         * @param message PunishmentsResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.PunishmentsResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PunishmentsResponse message, length delimited. Does not implicitly {@link model.PunishmentsResponse.verify|verify} messages.
         * @param message PunishmentsResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.PunishmentsResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PunishmentsResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.PunishmentsResponse & model.PunishmentsResponse.$Shape} PunishmentsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.PunishmentsResponse & model.PunishmentsResponse.$Shape;

        /**
         * Decodes a PunishmentsResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.PunishmentsResponse & model.PunishmentsResponse.$Shape} PunishmentsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.PunishmentsResponse & model.PunishmentsResponse.$Shape;

        /**
         * Verifies a PunishmentsResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PunishmentsResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PunishmentsResponse
         */
        static fromObject(object: { [k: string]: any }): model.PunishmentsResponse;

        /**
         * Creates a plain object from a PunishmentsResponse message. Also converts values to other types if specified.
         * @param message PunishmentsResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.PunishmentsResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PunishmentsResponse to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for PunishmentsResponse
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace PunishmentsResponse {

        /** Properties of a PunishmentsResponse. */
        interface $Properties {

            /** PunishmentsResponse punishments */
            punishments?: (model.Punishment.$Properties[]|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a PunishmentsResponse. */
        type $Shape = model.PunishmentsResponse.$Properties;
    }

    /** Represents a TreeHole */
    class TreeHole extends $protobuf.rpc.Service {

        /**
         * Constructs a new TreeHole service.
         * @param rpcImpl RPC implementation
         * @param [requestDelimited=false] Whether requests are length-delimited
         * @param [responseDelimited=false] Whether responses are length-delimited
         */
        constructor(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean);

        /**
         * Creates new TreeHole service using the specified rpc implementation.
         * @param rpcImpl RPC implementation
         * @param [requestDelimited=false] Whether requests are length-delimited
         * @param [responseDelimited=false] Whether responses are length-delimited
         * @returns RPC service. Useful where requests and/or responses are streamed.
         */
        static create(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean): TreeHole;

        /** Calls Ping. */
        ping: model.TreeHole.Ping;

        /** Calls GetOAuthConfig. */
        getOAuthConfig: model.TreeHole.GetOAuthConfig;

        /** Calls OAuthLogin. */
        oAuthLogin: model.TreeHole.OAuthLogin;

        /** Calls GetSiteConfig. */
        getSiteConfig: model.TreeHole.GetSiteConfig;

        /** Calls GetProfile. */
        getProfile: model.TreeHole.GetProfile;

        /** Calls UpdateSetting. */
        updateSetting: model.TreeHole.UpdateSetting;

        /** Calls CheckIn. */
        checkIn: model.TreeHole.CheckIn;

        /** Calls SetActiveIdentity. */
        setActiveIdentity: model.TreeHole.SetActiveIdentity;

        /** Calls GetAllCategories. */
        getAllCategories: model.TreeHole.GetAllCategories;

        /** Calls GetAllTags. */
        getAllTags: model.TreeHole.GetAllTags;

        /** Calls GetBrowsableTags. */
        getBrowsableTags: model.TreeHole.GetBrowsableTags;

        /** Calls GetHottestThreads. */
        getHottestThreads: model.TreeHole.GetHottestThreads;

        /** Calls GetLatestThreads. */
        getLatestThreads: model.TreeHole.GetLatestThreads;

        /** Calls GetUserThreads. */
        getUserThreads: model.TreeHole.GetUserThreads;

        /** Calls GetUserPosts. */
        getUserPosts: model.TreeHole.GetUserPosts;

        /** Calls GetUserFavThreads. */
        getUserFavThreads: model.TreeHole.GetUserFavThreads;

        /** Calls SearchThreads. */
        searchThreads: model.TreeHole.SearchThreads;

        /** Calls GetThreadUserIdentities. */
        getThreadUserIdentities: model.TreeHole.GetThreadUserIdentities;

        /** Calls PutThread. */
        putThread: model.TreeHole.PutThread;

        /** Calls PutPost. */
        putPost: model.TreeHole.PutPost;

        /** Calls DeleteThread. */
        deleteThread: model.TreeHole.DeleteThread;

        /** Calls DeletePost. */
        deletePost: model.TreeHole.DeletePost;

        /** Calls PutReport. */
        putReport: model.TreeHole.PutReport;

        /** Calls GetPost. */
        getPost: model.TreeHole.GetPost;

        /** Calls GetThread. */
        getThread: model.TreeHole.GetThread;

        /** Calls GetThreadPosts. */
        getThreadPosts: model.TreeHole.GetThreadPosts;

        /** Calls GetThreadPostsEx. */
        getThreadPostsEx: model.TreeHole.GetThreadPostsEx;

        /** Calls RateThread. */
        rateThread: model.TreeHole.RateThread;

        /** Calls FavThread. */
        favThread: model.TreeHole.FavThread;

        /** Calls RatePost. */
        ratePost: model.TreeHole.RatePost;

        /** Calls AppreciateThread. */
        appreciateThread: model.TreeHole.AppreciateThread;

        /** Calls AppreciatePost. */
        appreciatePost: model.TreeHole.AppreciatePost;

        /** Calls GetUnreadNotificationCount. */
        getUnreadNotificationCount: model.TreeHole.GetUnreadNotificationCount;

        /** Calls GetAllNotifications. */
        getAllNotifications: model.TreeHole.GetAllNotifications;

        /** Calls PutNotificationRead. */
        putNotificationRead: model.TreeHole.PutNotificationRead;

        /** Calls PutAllNotificationRead. */
        putAllNotificationRead: model.TreeHole.PutAllNotificationRead;

        /** Calls GetSubscribe. */
        getSubscribe: model.TreeHole.GetSubscribe;

        /** Calls PutSubscribe. */
        putSubscribe: model.TreeHole.PutSubscribe;

        /** Calls GetCreateIdentityQuota. */
        getCreateIdentityQuota: model.TreeHole.GetCreateIdentityQuota;

        /** Calls CreateIdentity. */
        createIdentity: model.TreeHole.CreateIdentity;

        /** Calls DisableIdentity. */
        disableIdentity: model.TreeHole.DisableIdentity;

        /** Calls GetPunishments. */
        getPunishments: model.TreeHole.GetPunishments;

        /** Calls GetUserStats. */
        getUserStats: model.TreeHole.GetUserStats;
    }

    namespace TreeHole {

        /**
         * Callback as used by {@link model.TreeHole#ping}.
         * @param error Error, if any
         * @param [response] EmptyRequest
         */
        type PingCallback = (error: (Error|null), response?: model.EmptyRequest) => void;

        /** Calls Ping. */
        type Ping = {
          (request: model.IEmptyRequest, callback: model.TreeHole.PingCallback): void;
          (request: model.IEmptyRequest): Promise<model.EmptyRequest>;
          readonly name: "Ping";
          readonly path: "/model.TreeHole/Ping";
          readonly requestType: "EmptyRequest";
          readonly responseType: "EmptyRequest";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getOAuthConfig}.
         * @param error Error, if any
         * @param [response] OAuthConfigResponse
         */
        type GetOAuthConfigCallback = (error: (Error|null), response?: model.OAuthConfigResponse) => void;

        /** Calls GetOAuthConfig. */
        type GetOAuthConfig = {
          (request: model.IOAuthConfigRequest, callback: model.TreeHole.GetOAuthConfigCallback): void;
          (request: model.IOAuthConfigRequest): Promise<model.OAuthConfigResponse>;
          readonly name: "GetOAuthConfig";
          readonly path: "/model.TreeHole/GetOAuthConfig";
          readonly requestType: "OAuthConfigRequest";
          readonly responseType: "OAuthConfigResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#oAuthLogin}.
         * @param error Error, if any
         * @param [response] OAuthLoginResponse
         */
        type OAuthLoginCallback = (error: (Error|null), response?: model.OAuthLoginResponse) => void;

        /** Calls OAuthLogin. */
        type OAuthLogin = {
          (request: model.IOAuthLoginRequest, callback: model.TreeHole.OAuthLoginCallback): void;
          (request: model.IOAuthLoginRequest): Promise<model.OAuthLoginResponse>;
          readonly name: "OAuthLogin";
          readonly path: "/model.TreeHole/OAuthLogin";
          readonly requestType: "OAuthLoginRequest";
          readonly responseType: "OAuthLoginResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getSiteConfig}.
         * @param error Error, if any
         * @param [response] SiteConfig
         */
        type GetSiteConfigCallback = (error: (Error|null), response?: model.SiteConfig) => void;

        /** Calls GetSiteConfig. */
        type GetSiteConfig = {
          (request: model.IEmptyRequest, callback: model.TreeHole.GetSiteConfigCallback): void;
          (request: model.IEmptyRequest): Promise<model.SiteConfig>;
          readonly name: "GetSiteConfig";
          readonly path: "/model.TreeHole/GetSiteConfig";
          readonly requestType: "EmptyRequest";
          readonly responseType: "SiteConfig";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getProfile}.
         * @param error Error, if any
         * @param [response] User
         */
        type GetProfileCallback = (error: (Error|null), response?: model.User) => void;

        /** Calls GetProfile. */
        type GetProfile = {
          (request: model.IEmptyRequest, callback: model.TreeHole.GetProfileCallback): void;
          (request: model.IEmptyRequest): Promise<model.User>;
          readonly name: "GetProfile";
          readonly path: "/model.TreeHole/GetProfile";
          readonly requestType: "EmptyRequest";
          readonly responseType: "User";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#updateSetting}.
         * @param error Error, if any
         * @param [response] Setting
         */
        type UpdateSettingCallback = (error: (Error|null), response?: model.Setting) => void;

        /** Calls UpdateSetting. */
        type UpdateSetting = {
          (request: model.ISetting, callback: model.TreeHole.UpdateSettingCallback): void;
          (request: model.ISetting): Promise<model.Setting>;
          readonly name: "UpdateSetting";
          readonly path: "/model.TreeHole/UpdateSetting";
          readonly requestType: "Setting";
          readonly responseType: "Setting";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#checkIn}.
         * @param error Error, if any
         * @param [response] FishResponse
         */
        type CheckInCallback = (error: (Error|null), response?: model.FishResponse) => void;

        /** Calls CheckIn. */
        type CheckIn = {
          (request: model.IEmptyRequest, callback: model.TreeHole.CheckInCallback): void;
          (request: model.IEmptyRequest): Promise<model.FishResponse>;
          readonly name: "CheckIn";
          readonly path: "/model.TreeHole/CheckIn";
          readonly requestType: "EmptyRequest";
          readonly responseType: "FishResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#setActiveIdentity}.
         * @param error Error, if any
         * @param [response] User
         */
        type SetActiveIdentityCallback = (error: (Error|null), response?: model.User) => void;

        /** Calls SetActiveIdentity. */
        type SetActiveIdentity = {
          (request: model.IIDRequest, callback: model.TreeHole.SetActiveIdentityCallback): void;
          (request: model.IIDRequest): Promise<model.User>;
          readonly name: "SetActiveIdentity";
          readonly path: "/model.TreeHole/SetActiveIdentity";
          readonly requestType: "IDRequest";
          readonly responseType: "User";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getAllCategories}.
         * @param error Error, if any
         * @param [response] CategoriesResponse
         */
        type GetAllCategoriesCallback = (error: (Error|null), response?: model.CategoriesResponse) => void;

        /** Calls GetAllCategories. */
        type GetAllCategories = {
          (request: model.IEmptyRequest, callback: model.TreeHole.GetAllCategoriesCallback): void;
          (request: model.IEmptyRequest): Promise<model.CategoriesResponse>;
          readonly name: "GetAllCategories";
          readonly path: "/model.TreeHole/GetAllCategories";
          readonly requestType: "EmptyRequest";
          readonly responseType: "CategoriesResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getAllTags}.
         * @param error Error, if any
         * @param [response] TagsResponse
         */
        type GetAllTagsCallback = (error: (Error|null), response?: model.TagsResponse) => void;

        /** Calls GetAllTags. */
        type GetAllTags = {
          (request: model.ITagsRequest, callback: model.TreeHole.GetAllTagsCallback): void;
          (request: model.ITagsRequest): Promise<model.TagsResponse>;
          readonly name: "GetAllTags";
          readonly path: "/model.TreeHole/GetAllTags";
          readonly requestType: "TagsRequest";
          readonly responseType: "TagsResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getBrowsableTags}.
         * @param error Error, if any
         * @param [response] TagsResponse
         */
        type GetBrowsableTagsCallback = (error: (Error|null), response?: model.TagsResponse) => void;

        /** Calls GetBrowsableTags. */
        type GetBrowsableTags = {
          (request: model.IEmptyRequest, callback: model.TreeHole.GetBrowsableTagsCallback): void;
          (request: model.IEmptyRequest): Promise<model.TagsResponse>;
          readonly name: "GetBrowsableTags";
          readonly path: "/model.TreeHole/GetBrowsableTags";
          readonly requestType: "EmptyRequest";
          readonly responseType: "TagsResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getHottestThreads}.
         * @param error Error, if any
         * @param [response] ThreadsResponse
         */
        type GetHottestThreadsCallback = (error: (Error|null), response?: model.ThreadsResponse) => void;

        /** Calls GetHottestThreads. */
        type GetHottestThreads = {
          (request: model.IThreadsQueryRequest, callback: model.TreeHole.GetHottestThreadsCallback): void;
          (request: model.IThreadsQueryRequest): Promise<model.ThreadsResponse>;
          readonly name: "GetHottestThreads";
          readonly path: "/model.TreeHole/GetHottestThreads";
          readonly requestType: "ThreadsQueryRequest";
          readonly responseType: "ThreadsResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getLatestThreads}.
         * @param error Error, if any
         * @param [response] ThreadsResponse
         */
        type GetLatestThreadsCallback = (error: (Error|null), response?: model.ThreadsResponse) => void;

        /** Calls GetLatestThreads. */
        type GetLatestThreads = {
          (request: model.IThreadsQueryRequest, callback: model.TreeHole.GetLatestThreadsCallback): void;
          (request: model.IThreadsQueryRequest): Promise<model.ThreadsResponse>;
          readonly name: "GetLatestThreads";
          readonly path: "/model.TreeHole/GetLatestThreads";
          readonly requestType: "ThreadsQueryRequest";
          readonly responseType: "ThreadsResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getUserThreads}.
         * @param error Error, if any
         * @param [response] ThreadsResponse
         */
        type GetUserThreadsCallback = (error: (Error|null), response?: model.ThreadsResponse) => void;

        /** Calls GetUserThreads. */
        type GetUserThreads = {
          (request: model.IThreadsQueryRequest, callback: model.TreeHole.GetUserThreadsCallback): void;
          (request: model.IThreadsQueryRequest): Promise<model.ThreadsResponse>;
          readonly name: "GetUserThreads";
          readonly path: "/model.TreeHole/GetUserThreads";
          readonly requestType: "ThreadsQueryRequest";
          readonly responseType: "ThreadsResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getUserPosts}.
         * @param error Error, if any
         * @param [response] PostsResponse
         */
        type GetUserPostsCallback = (error: (Error|null), response?: model.PostsResponse) => void;

        /** Calls GetUserPosts. */
        type GetUserPosts = {
          (request: model.IPostsQueryRequest, callback: model.TreeHole.GetUserPostsCallback): void;
          (request: model.IPostsQueryRequest): Promise<model.PostsResponse>;
          readonly name: "GetUserPosts";
          readonly path: "/model.TreeHole/GetUserPosts";
          readonly requestType: "PostsQueryRequest";
          readonly responseType: "PostsResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getUserFavThreads}.
         * @param error Error, if any
         * @param [response] ThreadsResponse
         */
        type GetUserFavThreadsCallback = (error: (Error|null), response?: model.ThreadsResponse) => void;

        /** Calls GetUserFavThreads. */
        type GetUserFavThreads = {
          (request: model.IThreadsQueryRequest, callback: model.TreeHole.GetUserFavThreadsCallback): void;
          (request: model.IThreadsQueryRequest): Promise<model.ThreadsResponse>;
          readonly name: "GetUserFavThreads";
          readonly path: "/model.TreeHole/GetUserFavThreads";
          readonly requestType: "ThreadsQueryRequest";
          readonly responseType: "ThreadsResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#searchThreads}.
         * @param error Error, if any
         * @param [response] ThreadsResponse
         */
        type SearchThreadsCallback = (error: (Error|null), response?: model.ThreadsResponse) => void;

        /** Calls SearchThreads. */
        type SearchThreads = {
          (request: model.ISearchRequest, callback: model.TreeHole.SearchThreadsCallback): void;
          (request: model.ISearchRequest): Promise<model.ThreadsResponse>;
          readonly name: "SearchThreads";
          readonly path: "/model.TreeHole/SearchThreads";
          readonly requestType: "SearchRequest";
          readonly responseType: "ThreadsResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getThreadUserIdentities}.
         * @param error Error, if any
         * @param [response] IdentitiesResponse
         */
        type GetThreadUserIdentitiesCallback = (error: (Error|null), response?: model.IdentitiesResponse) => void;

        /** Calls GetThreadUserIdentities. */
        type GetThreadUserIdentities = {
          (request: model.IThread, callback: model.TreeHole.GetThreadUserIdentitiesCallback): void;
          (request: model.IThread): Promise<model.IdentitiesResponse>;
          readonly name: "GetThreadUserIdentities";
          readonly path: "/model.TreeHole/GetThreadUserIdentities";
          readonly requestType: "Thread";
          readonly responseType: "IdentitiesResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#putThread}.
         * @param error Error, if any
         * @param [response] Thread
         */
        type PutThreadCallback = (error: (Error|null), response?: model.Thread) => void;

        /** Calls PutThread. */
        type PutThread = {
          (request: model.IThread, callback: model.TreeHole.PutThreadCallback): void;
          (request: model.IThread): Promise<model.Thread>;
          readonly name: "PutThread";
          readonly path: "/model.TreeHole/PutThread";
          readonly requestType: "Thread";
          readonly responseType: "Thread";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#putPost}.
         * @param error Error, if any
         * @param [response] Post
         */
        type PutPostCallback = (error: (Error|null), response?: model.Post) => void;

        /** Calls PutPost. */
        type PutPost = {
          (request: model.IPost, callback: model.TreeHole.PutPostCallback): void;
          (request: model.IPost): Promise<model.Post>;
          readonly name: "PutPost";
          readonly path: "/model.TreeHole/PutPost";
          readonly requestType: "Post";
          readonly responseType: "Post";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#deleteThread}.
         * @param error Error, if any
         * @param [response] EmptyRequest
         */
        type DeleteThreadCallback = (error: (Error|null), response?: model.EmptyRequest) => void;

        /** Calls DeleteThread. */
        type DeleteThread = {
          (request: model.IThread, callback: model.TreeHole.DeleteThreadCallback): void;
          (request: model.IThread): Promise<model.EmptyRequest>;
          readonly name: "DeleteThread";
          readonly path: "/model.TreeHole/DeleteThread";
          readonly requestType: "Thread";
          readonly responseType: "EmptyRequest";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#deletePost}.
         * @param error Error, if any
         * @param [response] EmptyRequest
         */
        type DeletePostCallback = (error: (Error|null), response?: model.EmptyRequest) => void;

        /** Calls DeletePost. */
        type DeletePost = {
          (request: model.IPost, callback: model.TreeHole.DeletePostCallback): void;
          (request: model.IPost): Promise<model.EmptyRequest>;
          readonly name: "DeletePost";
          readonly path: "/model.TreeHole/DeletePost";
          readonly requestType: "Post";
          readonly responseType: "EmptyRequest";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#putReport}.
         * @param error Error, if any
         * @param [response] Report
         */
        type PutReportCallback = (error: (Error|null), response?: model.Report) => void;

        /** Calls PutReport. */
        type PutReport = {
          (request: model.IReport, callback: model.TreeHole.PutReportCallback): void;
          (request: model.IReport): Promise<model.Report>;
          readonly name: "PutReport";
          readonly path: "/model.TreeHole/PutReport";
          readonly requestType: "Report";
          readonly responseType: "Report";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getPost}.
         * @param error Error, if any
         * @param [response] Post
         */
        type GetPostCallback = (error: (Error|null), response?: model.Post) => void;

        /** Calls GetPost. */
        type GetPost = {
          (request: model.IPost, callback: model.TreeHole.GetPostCallback): void;
          (request: model.IPost): Promise<model.Post>;
          readonly name: "GetPost";
          readonly path: "/model.TreeHole/GetPost";
          readonly requestType: "Post";
          readonly responseType: "Post";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getThread}.
         * @param error Error, if any
         * @param [response] Thread
         */
        type GetThreadCallback = (error: (Error|null), response?: model.Thread) => void;

        /** Calls GetThread. */
        type GetThread = {
          (request: model.IPostsQueryRequest, callback: model.TreeHole.GetThreadCallback): void;
          (request: model.IPostsQueryRequest): Promise<model.Thread>;
          readonly name: "GetThread";
          readonly path: "/model.TreeHole/GetThread";
          readonly requestType: "PostsQueryRequest";
          readonly responseType: "Thread";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getThreadPosts}.
         * @param error Error, if any
         * @param [response] PostsResponse
         */
        type GetThreadPostsCallback = (error: (Error|null), response?: model.PostsResponse) => void;

        /** Calls GetThreadPosts. */
        type GetThreadPosts = {
          (request: model.IPostsQueryRequest, callback: model.TreeHole.GetThreadPostsCallback): void;
          (request: model.IPostsQueryRequest): Promise<model.PostsResponse>;
          readonly name: "GetThreadPosts";
          readonly path: "/model.TreeHole/GetThreadPosts";
          readonly requestType: "PostsQueryRequest";
          readonly responseType: "PostsResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getThreadPostsEx}.
         * @param error Error, if any
         * @param [response] PostsResponse
         */
        type GetThreadPostsExCallback = (error: (Error|null), response?: model.PostsResponse) => void;

        /** Calls GetThreadPostsEx. */
        type GetThreadPostsEx = {
          (request: model.IPostsQueryRequestEx, callback: model.TreeHole.GetThreadPostsExCallback): void;
          (request: model.IPostsQueryRequestEx): Promise<model.PostsResponse>;
          readonly name: "GetThreadPostsEx";
          readonly path: "/model.TreeHole/GetThreadPostsEx";
          readonly requestType: "PostsQueryRequestEx";
          readonly responseType: "PostsResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#rateThread}.
         * @param error Error, if any
         * @param [response] Thread
         */
        type RateThreadCallback = (error: (Error|null), response?: model.Thread) => void;

        /** Calls RateThread. */
        type RateThread = {
          (request: model.IRateRequest, callback: model.TreeHole.RateThreadCallback): void;
          (request: model.IRateRequest): Promise<model.Thread>;
          readonly name: "RateThread";
          readonly path: "/model.TreeHole/RateThread";
          readonly requestType: "RateRequest";
          readonly responseType: "Thread";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#favThread}.
         * @param error Error, if any
         * @param [response] Thread
         */
        type FavThreadCallback = (error: (Error|null), response?: model.Thread) => void;

        /** Calls FavThread. */
        type FavThread = {
          (request: model.IFavRequest, callback: model.TreeHole.FavThreadCallback): void;
          (request: model.IFavRequest): Promise<model.Thread>;
          readonly name: "FavThread";
          readonly path: "/model.TreeHole/FavThread";
          readonly requestType: "FavRequest";
          readonly responseType: "Thread";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#ratePost}.
         * @param error Error, if any
         * @param [response] Post
         */
        type RatePostCallback = (error: (Error|null), response?: model.Post) => void;

        /** Calls RatePost. */
        type RatePost = {
          (request: model.IRateRequest, callback: model.TreeHole.RatePostCallback): void;
          (request: model.IRateRequest): Promise<model.Post>;
          readonly name: "RatePost";
          readonly path: "/model.TreeHole/RatePost";
          readonly requestType: "RateRequest";
          readonly responseType: "Post";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#appreciateThread}.
         * @param error Error, if any
         * @param [response] Thread
         */
        type AppreciateThreadCallback = (error: (Error|null), response?: model.Thread) => void;

        /** Calls AppreciateThread. */
        type AppreciateThread = {
          (request: model.IAppreciateRequest, callback: model.TreeHole.AppreciateThreadCallback): void;
          (request: model.IAppreciateRequest): Promise<model.Thread>;
          readonly name: "AppreciateThread";
          readonly path: "/model.TreeHole/AppreciateThread";
          readonly requestType: "AppreciateRequest";
          readonly responseType: "Thread";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#appreciatePost}.
         * @param error Error, if any
         * @param [response] Post
         */
        type AppreciatePostCallback = (error: (Error|null), response?: model.Post) => void;

        /** Calls AppreciatePost. */
        type AppreciatePost = {
          (request: model.IAppreciateRequest, callback: model.TreeHole.AppreciatePostCallback): void;
          (request: model.IAppreciateRequest): Promise<model.Post>;
          readonly name: "AppreciatePost";
          readonly path: "/model.TreeHole/AppreciatePost";
          readonly requestType: "AppreciateRequest";
          readonly responseType: "Post";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getUnreadNotificationCount}.
         * @param error Error, if any
         * @param [response] CountReply
         */
        type GetUnreadNotificationCountCallback = (error: (Error|null), response?: model.CountReply) => void;

        /** Calls GetUnreadNotificationCount. */
        type GetUnreadNotificationCount = {
          (request: model.IEmptyRequest, callback: model.TreeHole.GetUnreadNotificationCountCallback): void;
          (request: model.IEmptyRequest): Promise<model.CountReply>;
          readonly name: "GetUnreadNotificationCount";
          readonly path: "/model.TreeHole/GetUnreadNotificationCount";
          readonly requestType: "EmptyRequest";
          readonly responseType: "CountReply";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getAllNotifications}.
         * @param error Error, if any
         * @param [response] NotificationResponse
         */
        type GetAllNotificationsCallback = (error: (Error|null), response?: model.NotificationResponse) => void;

        /** Calls GetAllNotifications. */
        type GetAllNotifications = {
          (request: model.INotificationQueryRequest, callback: model.TreeHole.GetAllNotificationsCallback): void;
          (request: model.INotificationQueryRequest): Promise<model.NotificationResponse>;
          readonly name: "GetAllNotifications";
          readonly path: "/model.TreeHole/GetAllNotifications";
          readonly requestType: "NotificationQueryRequest";
          readonly responseType: "NotificationResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#putNotificationRead}.
         * @param error Error, if any
         * @param [response] EmptyRequest
         */
        type PutNotificationReadCallback = (error: (Error|null), response?: model.EmptyRequest) => void;

        /** Calls PutNotificationRead. */
        type PutNotificationRead = {
          (request: model.INotification, callback: model.TreeHole.PutNotificationReadCallback): void;
          (request: model.INotification): Promise<model.EmptyRequest>;
          readonly name: "PutNotificationRead";
          readonly path: "/model.TreeHole/PutNotificationRead";
          readonly requestType: "Notification";
          readonly responseType: "EmptyRequest";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#putAllNotificationRead}.
         * @param error Error, if any
         * @param [response] EmptyRequest
         */
        type PutAllNotificationReadCallback = (error: (Error|null), response?: model.EmptyRequest) => void;

        /** Calls PutAllNotificationRead. */
        type PutAllNotificationRead = {
          (request: model.IEmptyRequest, callback: model.TreeHole.PutAllNotificationReadCallback): void;
          (request: model.IEmptyRequest): Promise<model.EmptyRequest>;
          readonly name: "PutAllNotificationRead";
          readonly path: "/model.TreeHole/PutAllNotificationRead";
          readonly requestType: "EmptyRequest";
          readonly responseType: "EmptyRequest";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getSubscribe}.
         * @param error Error, if any
         * @param [response] Subscribe
         */
        type GetSubscribeCallback = (error: (Error|null), response?: model.Subscribe) => void;

        /** Calls GetSubscribe. */
        type GetSubscribe = {
          (request: model.ISubscribe, callback: model.TreeHole.GetSubscribeCallback): void;
          (request: model.ISubscribe): Promise<model.Subscribe>;
          readonly name: "GetSubscribe";
          readonly path: "/model.TreeHole/GetSubscribe";
          readonly requestType: "Subscribe";
          readonly responseType: "Subscribe";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#putSubscribe}.
         * @param error Error, if any
         * @param [response] Subscribe
         */
        type PutSubscribeCallback = (error: (Error|null), response?: model.Subscribe) => void;

        /** Calls PutSubscribe. */
        type PutSubscribe = {
          (request: model.ISubscribe, callback: model.TreeHole.PutSubscribeCallback): void;
          (request: model.ISubscribe): Promise<model.Subscribe>;
          readonly name: "PutSubscribe";
          readonly path: "/model.TreeHole/PutSubscribe";
          readonly requestType: "Subscribe";
          readonly responseType: "Subscribe";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getCreateIdentityQuota}.
         * @param error Error, if any
         * @param [response] QuotaResponse
         */
        type GetCreateIdentityQuotaCallback = (error: (Error|null), response?: model.QuotaResponse) => void;

        /** Calls GetCreateIdentityQuota. */
        type GetCreateIdentityQuota = {
          (request: model.IEmptyRequest, callback: model.TreeHole.GetCreateIdentityQuotaCallback): void;
          (request: model.IEmptyRequest): Promise<model.QuotaResponse>;
          readonly name: "GetCreateIdentityQuota";
          readonly path: "/model.TreeHole/GetCreateIdentityQuota";
          readonly requestType: "EmptyRequest";
          readonly responseType: "QuotaResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#createIdentity}.
         * @param error Error, if any
         * @param [response] User
         */
        type CreateIdentityCallback = (error: (Error|null), response?: model.User) => void;

        /** Calls CreateIdentity. */
        type CreateIdentity = {
          (request: model.IEmptyRequest, callback: model.TreeHole.CreateIdentityCallback): void;
          (request: model.IEmptyRequest): Promise<model.User>;
          readonly name: "CreateIdentity";
          readonly path: "/model.TreeHole/CreateIdentity";
          readonly requestType: "EmptyRequest";
          readonly responseType: "User";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#disableIdentity}.
         * @param error Error, if any
         * @param [response] User
         */
        type DisableIdentityCallback = (error: (Error|null), response?: model.User) => void;

        /** Calls DisableIdentity. */
        type DisableIdentity = {
          (request: model.IIdentity, callback: model.TreeHole.DisableIdentityCallback): void;
          (request: model.IIdentity): Promise<model.User>;
          readonly name: "DisableIdentity";
          readonly path: "/model.TreeHole/DisableIdentity";
          readonly requestType: "Identity";
          readonly responseType: "User";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getPunishments}.
         * @param error Error, if any
         * @param [response] PunishmentsResponse
         */
        type GetPunishmentsCallback = (error: (Error|null), response?: model.PunishmentsResponse) => void;

        /** Calls GetPunishments. */
        type GetPunishments = {
          (request: model.IEmptyRequest, callback: model.TreeHole.GetPunishmentsCallback): void;
          (request: model.IEmptyRequest): Promise<model.PunishmentsResponse>;
          readonly name: "GetPunishments";
          readonly path: "/model.TreeHole/GetPunishments";
          readonly requestType: "EmptyRequest";
          readonly responseType: "PunishmentsResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getUserStats}.
         * @param error Error, if any
         * @param [response] UserStatsResponse
         */
        type GetUserStatsCallback = (error: (Error|null), response?: model.UserStatsResponse) => void;

        /** Calls GetUserStats. */
        type GetUserStats = {
          (request: model.IEmptyRequest, callback: model.TreeHole.GetUserStatsCallback): void;
          (request: model.IEmptyRequest): Promise<model.UserStatsResponse>;
          readonly name: "GetUserStats";
          readonly path: "/model.TreeHole/GetUserStats";
          readonly requestType: "EmptyRequest";
          readonly responseType: "UserStatsResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };
    }
}
